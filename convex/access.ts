import { getAuthUserId } from "@convex-dev/auth/server"
import { ConvexError, v } from "convex/values"
import type { Id } from "./_generated/dataModel"
import { internalMutation, mutation, query, type QueryCtx } from "./_generated/server"

declare const process: { env: Record<string, string | undefined> }

export const TRIAL_MS = 72 * 60 * 60 * 1000

function ownerEmails() {
  return (process.env.OWNER_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
}

export async function loadAccess(ctx: QueryCtx, userId: Id<"users">) {
  const user = await ctx.db.get(userId)
  if (!user) return null
  const email = (user.email ?? "").toLowerCase()
  const isOwner = ownerEmails().includes(email)
  // TRIAL_MINUTES_OVERRIDE is for testing on the dev backend only; never set it in production.
  const override = Number(process.env.TRIAL_MINUTES_OVERRIDE)
  const trialEndsAt = user._creationTime + (override > 0 ? override * 60_000 : TRIAL_MS)
  const request = await ctx.db
    .query("subscriptionRequests")
    .withIndex("by_userId", (q) => q.eq("userId", userId))
    .first()
  const subscribed = request?.status === "active"
  return { user, email, isOwner, trialEndsAt, subscribed, request }
}

export async function requireOwner(ctx: QueryCtx) {
  const userId = await getAuthUserId(ctx)
  if (!userId) throw new ConvexError("Not signed in.")
  const a = await loadAccess(ctx, userId)
  if (!a?.isOwner) throw new ConvexError("Only the owner can do this.")
  return { userId, ...a }
}

// Trial status for the signed-in user. The clock starts when the account is created.
export const status = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx)
    if (!userId) return null
    const a = await loadAccess(ctx, userId)
    if (!a) return null
    const plan: "owner" | "subscribed" | "trial" = a.isOwner ? "owner" : a.subscribed ? "subscribed" : "trial"
    return {
      plan,
      trialEndsAt: a.trialEndsAt,
      requestedSubscription: !!a.request,
    }
  },
})

export const requestSubscription = mutation({
  args: {
    name: v.string(),
    organization: v.optional(v.string()),
    phone: v.optional(v.string()),
    plan: v.string(),
    seats: v.number(),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)
    if (!userId) throw new ConvexError("Not signed in.")
    const user = await ctx.db.get(userId)
    if (!user?.email) throw new ConvexError("Your account has no email.")
    const name = args.name.trim().slice(0, 120)
    if (!name) throw new ConvexError("Enter your name.")
    if (!["individual", "firm", "agency"].includes(args.plan)) throw new ConvexError("Choose a plan type.")
    if (!args.organization?.trim()) throw new ConvexError("Enter your firm, office or agency.")
    if ((args.phone ?? "").replace(/\D/g, "").length < 10) throw new ConvexError("Enter a phone number with area code.")
    const seats = Math.max(1, Math.min(500, Math.floor(args.seats)))
    const fields = {
      email: user.email,
      name,
      organization: args.organization?.trim().slice(0, 160) || undefined,
      phone: args.phone?.trim().slice(0, 30) || undefined,
      plan: args.plan,
      seats,
      message: args.message?.trim().slice(0, 1000) || undefined,
    }
    const existing = await ctx.db
      .query("subscriptionRequests")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first()
    if (existing) await ctx.db.patch(existing._id, fields)
    else await ctx.db.insert("subscriptionRequests", { userId, ...fields, status: "waiting" })
    return null
  },
})

export const listWaitlist = query({
  args: {},
  handler: async (ctx) => {
    await requireOwner(ctx)
    const rows = await ctx.db.query("subscriptionRequests").order("desc").take(200)
    return rows.map((r) => ({
      _id: r._id,
      _creationTime: r._creationTime,
      email: r.email,
      name: r.name,
      organization: r.organization,
      phone: r.phone,
      plan: r.plan,
      seats: r.seats,
      message: r.message,
      status: r.status,
    }))
  },
})

// Owner can activate (unlock) or put back on the waiting list
export const setRequestStatus = mutation({
  args: { id: v.id("subscriptionRequests"), status: v.union(v.literal("waiting"), v.literal("active"), v.literal("declined")) },
  handler: async (ctx, args) => {
    await requireOwner(ctx)
    await ctx.db.patch(args.id, { status: args.status })
    return null
  },
})

export const recordInvite = internalMutation({
  args: { email: v.string(), name: v.string(), sentBy: v.id("users"), status: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("invites", args)
    return null
  },
})

export const listInvites = query({
  args: {},
  handler: async (ctx) => {
    await requireOwner(ctx)
    const rows = await ctx.db.query("invites").order("desc").take(100)
    return rows.map((r) => ({ _id: r._id, _creationTime: r._creationTime, email: r.email, name: r.name, status: r.status }))
  },
})
