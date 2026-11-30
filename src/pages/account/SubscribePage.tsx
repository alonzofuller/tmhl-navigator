import { useAuthActions } from "@convex-dev/auth/react"
import {
  Button,
  Field,
  Input,
  makeStyles,
  MessageBar,
  MessageBarBody,
  Radio,
  RadioGroup,
  SpinButton,
  Textarea,
  tokens,
} from "@fluentui/react-components"
import { LockClosed24Regular } from "@fluentui/react-icons"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import { PublicLayout } from "../../components/layout/PublicLayout"

const useStyles = makeStyles({
  wrap: { display: "flex", justifyContent: "center", padding: "40px 16px 56px" },
  panel: {
    width: "100%",
    maxWidth: "640px",
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderTop: "3px solid var(--tmhl-gold-bright)",
    borderRadius: "6px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    "@media (max-width: 600px)": { padding: "20px" },
  },
  icon: { color: "var(--tmhl-gold)" },
  h1: { fontSize: "26px", fontWeight: tokens.fontWeightSemibold, margin: 0 },
  p: { margin: 0, color: tokens.colorNeutralForeground2, fontSize: "15px", lineHeight: "24px" },
  row: { display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "space-between", marginTop: "8px" },
})

/** Shown when the trial has ended (locked) and from the "Request to subscribe" button. */
export default function SubscribePage({ locked }: { locked?: boolean }) {
  const styles = useStyles()
  const navigate = useNavigate()
  const { signOut } = useAuthActions()
  const me = useQuery(api.profiles.me)
  const access = useQuery(api.access.status)
  const request = useMutation(api.access.requestSubscription)
  const [name, setName] = useState("")
  const [organization, setOrganization] = useState("")
  const [phone, setPhone] = useState("")
  const [plan, setPlan] = useState("")
  const [seats, setSeats] = useState(1)
  const [message, setMessage] = useState("")
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (me) {
      setName((n) => n || me.profile?.displayName || me.name || "")
      setOrganization((o) => o || me.profile?.organization || "")
    }
  }, [me])

  async function submit() {
    setError(null)
    setBusy(true)
    try {
      await request({ name, organization, phone, plan, seats, message })
      setDone(true)
    } catch (err) {
      setError(err instanceof ConvexError ? String(err.data) : "Could not send your request. Try again.")
    } finally {
      setBusy(false)
    }
  }

  const already = done || access?.requestedSubscription

  return (
    <PublicLayout hideActions>
      <div className={styles.wrap}>
        <div className={styles.panel}>
          <LockClosed24Regular className={styles.icon} />
          <h1 className={styles.h1}>
            {locked ? "Your 72-hour trial has ended" : "Request a subscription"}
          </h1>
          <p className={styles.p}>
            {locked
              ? "Thank you for trying TMHL Navigator. Your access is paused, and nothing you saved has been deleted. Subscriptions are opening soon. Request one below and you will be placed on the priority list. We will contact you personally when your access is ready."
              : "Subscriptions are opening soon. Request one below and you will be placed on the priority list."}
          </p>

          {already ? (
            <MessageBar intent="success">
              <MessageBarBody>
                You are on the list. We will contact you at {me?.email ?? "your email"} when your subscription is ready.
              </MessageBarBody>
            </MessageBar>
          ) : (
            <>
              <MessageBar intent="info">
                <MessageBarBody>
                  Pricing has not been set yet and will be shared with you before anything is charged. Sending this
                  request costs nothing and does not commit you to buy. We will reply personally by email.
                </MessageBarBody>
              </MessageBar>
              <Field label="Account email" hint="Your request is tied to this email. We will contact you here.">
                <Input value={me?.email ?? ""} readOnly />
              </Field>
              <Field label="Full name" required>
                <Input value={name} maxLength={120} onChange={(_, d) => setName(d.value)} />
              </Field>
              <Field label="Firm, office or agency" required>
                <Input value={organization} maxLength={160} onChange={(_, d) => setOrganization(d.value)} />
              </Field>
              <Field label="Phone" required>
                <Input value={phone} maxLength={30} type="tel" onChange={(_, d) => setPhone(d.value)} />
              </Field>
              <Field label="Subscription for" required>
                <RadioGroup value={plan} onChange={(_, d) => setPlan(d.value)}>
                  <Radio value="individual" label="Just me" />
                  <Radio value="firm" label="My law firm or practice" />
                  <Radio value="agency" label="A government office, court or agency" />
                </RadioGroup>
              </Field>
              {(plan === "firm" || plan === "agency") && (
                <Field label="How many people need access?">
                  <SpinButton min={1} max={500} value={seats} onChange={(_, d) => setSeats(Number(d.value ?? d.displayValue) || 1)} />
                </Field>
              )}
              <Field label="Anything we should know?" hint="Optional">
                <Textarea value={message} maxLength={1000} onChange={(_, d) => setMessage(d.value)} />
              </Field>
              {error && (
                <MessageBar intent="error">
                  <MessageBarBody>{error}</MessageBarBody>
                </MessageBar>
              )}
            </>
          )}

          <div className={styles.row}>
            {locked ? (
              <Button
                onClick={async () => {
                  navigate("/", { replace: true })
                  await signOut()
                }}
              >
                Sign out
              </Button>
            ) : (
              <Button onClick={() => navigate(-1)}>Back</Button>
            )}
            {!already && (
              <Button appearance="primary" disabled={busy || !name.trim() || !organization.trim() || phone.replace(/\D/g, "").length < 10 || !plan} onClick={submit}>
                {busy ? "Sending..." : "Request to subscribe"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
