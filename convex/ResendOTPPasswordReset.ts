import Resend from "@auth/core/providers/resend"

declare const process: { env: Record<string, string | undefined> }

// Emails an 8-digit password reset code through Resend (https://resend.com).
// Needs AUTH_RESEND_KEY set on the Convex deployment; AUTH_EMAIL_FROM is optional.
export const ResendOTPPasswordReset = Resend({
  id: "resend-otp-password-reset",
  apiKey: process.env.AUTH_RESEND_KEY,
  maxAge: 60 * 15,
  async generateVerificationToken() {
    const bytes = new Uint32Array(1)
    crypto.getRandomValues(bytes)
    return String(bytes[0] % 100_000_000).padStart(8, "0")
  },
  async sendVerificationRequest({ identifier: email, provider, token }) {
    if (!provider.apiKey) throw new Error("Password reset email is not configured.")
    const from = process.env.AUTH_EMAIL_FROM ?? "TMHL Navigator <no-reply@txmhnavigator.com>"
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${provider.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Your TMHL Navigator password reset code",
        text:
          `Your TMHL Navigator password reset code is ${token}\n\n` +
          "It expires in 15 minutes. If you did not ask to reset your password, you can ignore this email.",
      }),
    })
    if (!res.ok) throw new Error("Could not send the reset email.")
  },
})
