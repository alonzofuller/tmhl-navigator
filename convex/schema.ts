import { authTables } from "@convex-dev/auth/server"
import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

// Professional profile only. Never store patient, client or case information here.
export default defineSchema({
  ...authTables,
  profiles: defineTable({
    userId: v.id("users"),
    displayName: v.string(),
    role: v.string(),
    organization: v.optional(v.string()),
    barNumber: v.optional(v.string()),
    primaryCounty: v.string(),
    practiceAreas: v.array(v.string()),
    themeMode: v.optional(v.string()),
    onboardingComplete: v.boolean(),
    disclaimerAcceptedAt: v.optional(v.number()),
  }).index("by_userId", ["userId"]),
  // People who asked to subscribe after their trial
  subscriptionRequests: defineTable({
    userId: v.id("users"),
    email: v.string(),
    name: v.string(),
    organization: v.optional(v.string()),
    phone: v.optional(v.string()),
    plan: v.string(),
    seats: v.number(),
    message: v.optional(v.string()),
    status: v.string(),
  }).index("by_userId", ["userId"]),
  // Invitations the owner sent
  invites: defineTable({
    email: v.string(),
    name: v.string(),
    sentBy: v.id("users"),
    status: v.string(),
  }).index("by_email", ["email"]),
})
