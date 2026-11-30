import { Button, Field, Input, MessageBar, MessageBarBody, Textarea } from "@fluentui/react-components"
import { useAction, useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { useState } from "react"
import { Navigate } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import type { Id } from "../../../convex/_generated/dataModel"
import { useAccountStyles } from "./ProfilePage"

function useIsOwner() {
  const access = useQuery(api.access.status)
  return access === undefined ? undefined : access?.plan === "owner"
}

const fmt = (t: number) => new Date(t).toLocaleString()

export function InvitePage() {
  const styles = useAccountStyles()
  const isOwner = useIsOwner()
  const send = useAction(api.invites.sendInvite)
  const invites = useQuery(api.access.listInvites, isOwner ? {} : "skip")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [note, setNote] = useState("")
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  if (isOwner === false) return <Navigate to="/" replace />

  async function onSend() {
    setStatus(null)
    setBusy(true)
    try {
      await send({ name, email, note: note || undefined })
      setStatus({ kind: "success", text: `Invitation sent to ${name} at ${email}.` })
      setName("")
      setEmail("")
      setNote("")
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof ConvexError ? String(err.data) : "Could not send. Try again." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.page}>
      <div>
        <h1 className={styles.h1}>Invite someone</h1>
        <p className={styles.sub}>They receive a branded email with the download link and 72 hours of full access from when they sign up.</p>
      </div>
      <div className={styles.card}>
        <Field label="Their name" required>
          <Input value={name} maxLength={120} placeholder="Susan Hawk" onChange={(_, d) => setName(d.value)} />
        </Field>
        <Field label="Their email" required>
          <Input type="email" value={email} onChange={(_, d) => setEmail(d.value)} />
        </Field>
        <Field label="Personal note" hint="Optional. Appears in the email in italics.">
          <Textarea value={note} maxLength={600} onChange={(_, d) => setNote(d.value)} />
        </Field>
        {status && (
          <MessageBar intent={status.kind}>
            <MessageBarBody>{status.text}</MessageBarBody>
          </MessageBar>
        )}
        <div className={styles.row}>
          <Button appearance="primary" disabled={busy || !name.trim() || !email.trim()} onClick={onSend}>
            {busy ? "Sending..." : "Send invitation"}
          </Button>
        </div>
      </div>
      <div className={styles.card}>
        <h2 className={styles.h2}>Sent invitations</h2>
        {!invites?.length ? (
          <p className={styles.muted}>None yet.</p>
        ) : (
          invites.map((i) => (
            <p key={i._id} className={styles.muted}>
              <strong>{i.name}</strong>, {i.email}, {fmt(i._creationTime)}, {i.status}
            </p>
          ))
        )}
      </div>
    </div>
  )
}

export function WaitlistPage() {
  const styles = useAccountStyles()
  const isOwner = useIsOwner()
  const rows = useQuery(api.access.listWaitlist, isOwner ? {} : "skip")
  const setStatus = useMutation(api.access.setRequestStatus)
  if (isOwner === false) return <Navigate to="/" replace />
  const label: Record<string, string> = { individual: "Individual", firm: "Law firm", agency: "Agency / court" }

  return (
    <div className={styles.page}>
      <div>
        <h1 className={styles.h1}>Waiting list</h1>
        <p className={styles.sub}>People who asked to subscribe. Unlock gives that person full access again.</p>
      </div>
      {!rows?.length ? (
        <div className={styles.card}>
          <p className={styles.muted}>No requests yet.</p>
        </div>
      ) : (
        rows.map((r) => (
          <div key={r._id} className={styles.card}>
            <h2 className={styles.h2}>
              {r.name} <span className="tmhl-label" style={{ marginLeft: 8, fontSize: 11, color: "var(--tmhl-gold)" }}>{r.status}</span>
            </h2>
            <p className={styles.muted}>
              {r.email}
              {r.phone ? `, ${r.phone}` : ""}
              {r.organization ? `, ${r.organization}` : ""}
              <br />
              {label[r.plan] ?? r.plan}
              {r.plan !== "individual" ? `, ${r.seats} people` : ""}, requested {fmt(r._creationTime)}
              {r.message ? (
                <>
                  <br />
                  &ldquo;{r.message}&rdquo;
                </>
              ) : null}
            </p>
            <div className={styles.row}>
              {r.status !== "active" ? (
                <Button appearance="primary" onClick={() => setStatus({ id: r._id as Id<"subscriptionRequests">, status: "active" })}>
                  Unlock access
                </Button>
              ) : (
                <Button onClick={() => setStatus({ id: r._id as Id<"subscriptionRequests">, status: "waiting" })}>
                  Move back to waiting
                </Button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
