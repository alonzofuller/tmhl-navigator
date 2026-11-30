import Resend from "@auth/core/providers/resend"

declare const process: { env: Record<string, string | undefined> }

// Emails an 8-digit code to confirm a new account's email address (sent at sign-up,
// and at sign-in for any account that has not been verified yet).
// Needs AUTH_RESEND_KEY on the deployment. AUTH_DEV_LOG_CODES=1 (dev backend only, never production)
// writes the code to the Convex logs instead of emailing it.
export const ResendOTPVerify = Resend({
  id: "resend-otp-verify",
  apiKey: process.env.AUTH_RESEND_KEY,
  maxAge: 60 * 20,
  async generateVerificationToken() {
    const bytes = new Uint32Array(1)
    crypto.getRandomValues(bytes)
    return String(bytes[0] % 100_000_000).padStart(8, "0")
  },
  async sendVerificationRequest({ identifier: email, provider, token }) {
    if (process.env.AUTH_DEV_LOG_CODES === "1") {
      console.log(`[dev] verification code for ${email}: ${token}`)
      return
    }
    if (!provider.apiKey) throw new Error("Verification email is not configured.")
    const from = process.env.AUTH_EMAIL_FROM ?? "TMHL Navigator <no-reply@txmhnavigator.com>"
    const html = `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #E1E4E8;border-radius:6px;overflow:hidden">
  <div style="background:#1B2A41;border-bottom:3px solid #D6BC86;padding:20px 28px;color:#fff;font-size:18px;font-weight:600">TMHL Navigator</div>
  <div style="padding:28px;color:#1F2328;font-size:15px;line-height:24px">
    <p style="margin:0 0 16px">Enter this code to confirm your email address:</p>
    <p style="margin:0 0 20px;font-size:30px;letter-spacing:6px;font-weight:600;color:#1B2A41">${token}</p>
    <p style="margin:0;color:#57606A;font-size:13px">The code expires in 20 minutes. If you did not create a TMHL Navigator account, you can ignore this email.</p>
  </div></div>`
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${provider.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `${token} is your TMHL Navigator verification code`,
        html,
        text: `Your TMHL Navigator verification code is ${token}\n\nIt expires in 20 minutes. If you did not create an account, you can ignore this email.`,
      }),
    })
    if (!res.ok) throw new Error("Could not send the verification email.")
  },
})
