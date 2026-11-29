import { getAuthUserId } from "@convex-dev/auth/server"
import { ConvexError, v } from "convex/values"
import { mutation, query } from "./_generated/server"

const ROLES = ["attorney", "prosecutor", "judge-court-staff", "clinician", "hospital-staff", "law-enforcement", "advocate", "other"]
const COUNTIES = ["dallas", "harris", "tarrant", "statewide", "other"]
const AREAS = ["civil", "criminal", "attorney-access", "patient-rights", "documents"]

const profileFields = {
  displayName: v.string(),
  role: v.string(),
  organization: v.optional(v.string()),
  barNumber: v.optional(v.string()),
  primaryCounty: v.string(),
  practiceAreas: v.array(v.string()),
}

function clean(s: string | undefined, max: number) {
  const t = (s ?? "").trim()
  return t.length ? t.slice(0, max) : undefined
}

function validate(args: { displayName: string; role: string; primaryCounty: string; practiceAreas: string[] }) {
  if (!clean(args.displayName, 120)) throw new ConvexError("Enter your name.")
  if (!ROLES.includes(args.role)) throw new ConvexError("Choose a role.")
  if (!COUNTIES.includes(args.primaryCounty)) throw new ConvexError("Choose a primary county.")
  if (args.practiceAreas.some((a) => !AREAS.includes(a))) throw new ConvexError("Unknown practice area.")
}

async function requireUser(ctx: Parameters<typeof getAuthUserId>[0]) {
  const userId = await getAuthUserId(ctx)
  if (!userId) throw new ConvexError("Not signed in.")
  return userId
}

export const me = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx)
    if (!userId) return null
    const user = await ctx.db.get(userId)
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique()
    return { email: user?.email ?? null, name: user?.name ?? null, profile }
  },
})

export const saveProfile = mutation({
  args: { ...profileFields, completeOnboarding: v.optional(v.boolean()), acceptDisclaimer: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    const userId = await requireUser(ctx)
    validate(args)
    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique()
    const fields = {
      displayName: clean(args.displayName, 120)!,
      role: args.role,
      organization: clean(args.organization, 160),
      barNumber: clean(args.barNumber, 20),
      primaryCounty: args.primaryCounty,
      practiceAreas: args.practiceAreas,
    }
    if (args.completeOnboarding && !args.acceptDisclaimer && !existing?.disclaimerAcceptedAt) {
      throw new ConvexError("Please acknowledge the professional-use notice.")
    }
    const extra = {
      ...(args.completeOnboarding ? { onboardingComplete: true } : {}),
      ...(args.acceptDisclaimer ? { disclaimerAcceptedAt: Date.now() } : {}),
    }
    if (existing) {
      await ctx.db.patch(existing._id, { ...fields, ...extra })
    } else {
      await ctx.db.insert("profiles", { userId, ...fields, onboardingComplete: false, ...extra })
    }
    return null
  },
})

export const setThemePreference = mutation({
  args: { themeMode: v.union(v.literal("light"), v.literal("dark"), v.literal("system"), v.literal("high-contrast")) },
  handler: async (ctx, args) => {
    const userId = await requireUser(ctx)
    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique()
    if (existing) await ctx.db.patch(existing._id, { themeMode: args.themeMode })
    return null
  },
})

// Permanently removes the signed-in user's account, profile and sign-in records.
export const deleteMyAccount = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await requireUser(ctx)
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .unique()
    if (profile) await ctx.db.delete(profile._id)
    const accounts = await ctx.db
      .query("authAccounts")
      .withIndex("userIdAndProvider", (q) => q.eq("userId", userId))
      .take(20)
    for (const a of accounts) await ctx.db.delete(a._id)
    const sessions = await ctx.db
      .query("authSessions")
      .withIndex("userId", (q) => q.eq("userId", userId))
      .take(100)
    for (const s of sessions) {
      const tokens = await ctx.db
        .query("authRefreshTokens")
        .withIndex("sessionId", (q) => q.eq("sessionId", s._id))
        .take(100)
      for (const t of tokens) await ctx.db.delete(t._id)
      await ctx.db.delete(s._id)
    }
    await ctx.db.delete(userId)
    return null
  },
})
