import { Password } from "@convex-dev/auth/providers/Password"
import { convexAuth } from "@convex-dev/auth/server"
import { ConvexError } from "convex/values"
import { ResendOTPPasswordReset } from "./ResendOTPPasswordReset"
import { ResendOTPVerify } from "./ResendOTPVerify"

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    Password({
      reset: ResendOTPPasswordReset,
      verify: ResendOTPVerify,
      profile(params) {
        const email = String(params.email ?? "").trim().toLowerCase()
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          throw new ConvexError("Enter a valid email address.")
        }
        const name = typeof params.name === "string" ? params.name.trim().slice(0, 120) : undefined
        const result: { email: string; name?: string } = { email }
        if (name) result.name = name
        return result
      },
      validatePasswordRequirements(password: string) {
        if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
          throw new ConvexError("Password must be at least 10 characters and include a letter and a number.")
        }
      },
    }),
  ],
})
