"use node"

import { getAuthUserId } from "@convex-dev/auth/server"
import { ConvexError, v } from "convex/values"
import { api, internal } from "./_generated/api"
import { action } from "./_generated/server"

declare const process: { env: Record<string, string | undefined> }

const DOWNLOAD_URL = "https://github.com/alonzofuller/tmhl-navigator/releases/latest/download/TMHL-Navigator-setup.exe"
const SITE_URL = "https://txmhnavigator.com"

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)
}

function inviteHtml(name: string, fromName: string, note: string | undefined) {
  const n = esc(name)
  const f = esc(fromName)
  const msg = note ? `<p style="margin:0 0 20px;font-size:15px;line-height:24px;color:#33506F;font-style:italic">&ldquo;${esc(note)}&rdquo;</p>` : ""
  return `<!doctype html><html><body style="margin:0;background:#F6F5F2;font-family:'Segoe UI',Arial,sans-serif;color:#1C2230">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F5F2;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border:1px solid #E5E2DA">
<tr><td style="background:#1B2A41;border-top:4px solid #D6BC86;padding:36px 40px">
<div style="color:#D6BC86;font-size:12px;letter-spacing:2px;font-weight:600;text-transform:uppercase">Private invitation</div>
<div style="color:#FFFFFF;font-size:28px;line-height:36px;font-weight:600;margin-top:12px">Texas Mental Health Law Navigator</div>
<div style="color:#D5DEE8;font-size:15px;line-height:24px;margin-top:10px">Texas mental health law, organized for the people who practice it.</div>
</td></tr>
<tr><td style="padding:36px 40px">
<p style="margin:0 0 16px;font-size:16px;line-height:26px">Dear ${n},</p>
<p style="margin:0 0 16px;font-size:15px;line-height:24px;color:#4B5363">${f} has invited you to try TMHL Navigator, a professional reference for Texas attorneys, prosecutors, courts and clinicians. It brings civil commitment, criminal mental health procedure, attorney access, county courts and contacts, and forms together in one place.</p>
${msg}
<p style="margin:0 0 28px;font-size:15px;line-height:24px;color:#4B5363">Your invitation includes <strong style="color:#1C2230">72 hours of full access</strong>, starting when you create your account.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="background:#C9A96E"><a href="${DOWNLOAD_URL}" style="display:inline-block;padding:14px 28px;color:#14171C;font-weight:600;font-size:15px;text-decoration:none">Download for Windows</a></td>
<td style="width:12px"></td>
<td style="border:1px solid #1B2A41"><a href="${SITE_URL}/signup" style="display:inline-block;padding:13px 24px;color:#1B2A41;font-weight:600;font-size:15px;text-decoration:none">Open in your browser</a></td>
</tr></table>
<p style="margin:28px 0 0;font-size:13px;line-height:20px;color:#6E7584">Selecting <strong>Download for Windows</strong> downloads the installer. Open the downloaded file, then select <strong>Next</strong> and <strong>Install</strong>. If Windows shows &ldquo;Windows protected your PC&rdquo;, select <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
</td></tr>
<tr><td style="padding:20px 40px;border-top:1px solid #E5E2DA;font-size:12px;line-height:18px;color:#6E7584">
TMHL Navigator is a legal reference, not legal advice, and not a case management system. Content is in draft pending review by a qualified Texas attorney. Never enter patient or client information.
</td></tr></table></td></tr></table></body></html>`
}

export const sendInvite = action({
  args: { email: v.string(), name: v.string(), note: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx)
    if (!userId) throw new ConvexError("Not signed in.")
    const access = await ctx.runQuery(api.access.status, {})
    if (access?.plan !== "owner") throw new ConvexError("Only the owner can send invitations.")
    const me = await ctx.runQuery(api.profiles.me, {})
    const email = args.email.trim().toLowerCase()
    const name = args.name.trim().slice(0, 120)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ConvexError("Enter a valid email address.")
    if (!name) throw new ConvexError("Enter the person's name.")
    const note = args.note?.trim().slice(0, 600) || undefined
    const fromName = me?.profile?.displayName ?? me?.name ?? "A colleague"
    const key = process.env.AUTH_RESEND_KEY
    if (!key) throw new ConvexError("Email sending is not configured.")
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INVITE_EMAIL_FROM ?? "TMHL Navigator <invite@txmhnavigator.com>",
        to: [email],
        reply_to: me?.email ?? undefined,
        subject: `${fromName} invited you to TMHL Navigator`,
        html: inviteHtml(name, fromName, note),
      }),
    })
    await ctx.runMutation(internal.access.recordInvite, {
      email,
      name,
      sentBy: userId,
      status: res.ok ? "sent" : "failed",
    })
    if (!res.ok) throw new ConvexError("The invitation could not be sent. Try again.")
    return null
  },
})
