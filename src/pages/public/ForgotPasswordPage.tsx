import { useAuthActions } from "@convex-dev/auth/react"
import { Button, Field, Input, makeStyles, MessageBar, MessageBarBody, tokens } from "@fluentui/react-components"
import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { PasswordInput } from "../../components/account/PasswordInput"
import { PublicLayout } from "../../components/layout/PublicLayout"

const useStyles = makeStyles({
  wrap: { display: "flex", justifyContent: "center", padding: "56px 16px" },
  panel: {
    width: "100%",
    maxWidth: "440px",
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderTop: "3px solid var(--tmhl-gold-bright)",
    borderRadius: "6px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  h1: { fontSize: "24px", fontWeight: tokens.fontWeightSemibold, margin: 0 },
  sub: { margin: 0, color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "22px" },
  link: { fontSize: "14px", margin: 0 },
})

export default function ForgotPasswordPage() {
  const styles = useStyles()
  const { signIn } = useAuthActions()
  const navigate = useNavigate()
  const [step, setStep] = useState<"email" | "code">("email")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function sendCode(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      const fd = new FormData()
      fd.set("email", email.trim())
      fd.set("flow", "reset")
      await signIn("password", fd)
      setStep("code")
    } catch {
      setError("Could not send a reset code. Check the email address and try again.")
    } finally {
      setBusy(false)
    }
  }

  async function resetPassword(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError("The two passwords do not match.")
      return
    }
    setBusy(true)
    try {
      const fd = new FormData()
      fd.set("email", email.trim())
      fd.set("code", code.trim())
      fd.set("newPassword", password)
      fd.set("flow", "reset-verification")
      await signIn("password", fd)
      navigate("/", { replace: true })
    } catch (err) {
      const msg = err instanceof Error ? err.message : ""
      setError(
        /Password must/i.test(msg)
          ? "Password must be at least 10 characters and include a letter and a number."
          : "That code is wrong or has expired. Request a new code and try again.",
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <PublicLayout hideActions>
      <div className={styles.wrap}>
        {step === "email" ? (
          <form className={styles.panel} onSubmit={sendCode} noValidate>
            <h1 className={styles.h1}>Reset your password</h1>
            <p className={styles.sub}>Enter the email for your account. We will email you an 8-digit code.</p>
            {error && (
              <MessageBar intent="error">
                <MessageBarBody>{error}</MessageBarBody>
              </MessageBar>
            )}
            <Field label="Work email" required>
              <Input type="email" value={email} onChange={(_, d) => setEmail(d.value)} autoComplete="email" />
            </Field>
            <Button type="submit" appearance="primary" size="large" disabled={busy || !email}>
              {busy ? "Sending..." : "Email me a code"}
            </Button>
            <p className={styles.link}>
              <Link to="/signin">Back to sign in</Link>
            </p>
          </form>
        ) : (
          <form className={styles.panel} onSubmit={resetPassword} noValidate>
            <h1 className={styles.h1}>Enter your code</h1>
            <p className={styles.sub}>
              If an account exists for {email}, a code is on its way. It expires in 15 minutes.
            </p>
            {error && (
              <MessageBar intent="error">
                <MessageBarBody>{error}</MessageBarBody>
              </MessageBar>
            )}
            <Field label="8-digit code" required>
              <Input
                value={code}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                onChange={(_, d) => setCode(d.value.replace(/[^0-9]/g, ""))}
              />
            </Field>
            <Field label="New password" required hint="At least 10 characters, with a letter and a number.">
              <PasswordInput value={password} onChange={(_, d) => setPassword(d.value)} autoComplete="new-password" />
            </Field>
            <Field label="Confirm new password" required>
              <PasswordInput value={confirm} onChange={(_, d) => setConfirm(d.value)} autoComplete="new-password" />
            </Field>
            <Button
              type="submit"
              appearance="primary"
              size="large"
              disabled={busy || code.length !== 8 || !password || !confirm}
            >
              {busy ? "Saving..." : "Set new password"}
            </Button>
            <p className={styles.link}>
              <Button appearance="transparent" onClick={() => setStep("email")}>
                Send a new code
              </Button>
            </p>
          </form>
        )}
      </div>
    </PublicLayout>
  )
}
