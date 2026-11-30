import { useAuthActions } from "@convex-dev/auth/react"
import { Button, Field, Input, makeStyles, MessageBar, MessageBarBody, Spinner, tokens } from "@fluentui/react-components"
import { useConvexAuth } from "convex/react"
import { ConvexError } from "convex/values"
import { useEffect, useState, type FormEvent } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { PublicLayout } from "../../components/layout/PublicLayout"
import { PasswordInput } from "../../components/account/PasswordInput"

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
  submit: { marginTop: "8px" },
  switch: { fontSize: "14px", color: tokens.colorNeutralForeground2, margin: 0 },
  note: { fontSize: "12px", lineHeight: "18px", color: tokens.colorNeutralForeground3, margin: 0 },
})

function friendlyError(err: unknown, mode: "signIn" | "signUp") {
  if (err instanceof ConvexError) return String(err.data)
  const msg = err instanceof Error ? err.message : String(err)
  if (/already exists/i.test(msg)) return "An account with this email already exists. Sign in instead."
  if (/InvalidSecret|InvalidAccountId|Invalid credentials/i.test(msg))
    return "That email and password do not match an account."
  if (/Password must/i.test(msg)) return "Password must be at least 10 characters and include a letter and a number."
  if (/valid email/i.test(msg)) return "Enter a valid email address."
  if (/TooManyFailedAttempts|rate/i.test(msg)) return "Too many attempts. Wait a few minutes and try again."
  return mode === "signIn" ? "Could not sign in. Check your email and password." : "Could not create the account. Try again."
}

export default function AuthPage({ mode }: { mode: "signIn" | "signUp" }) {
  const styles = useStyles()
  const { signIn } = useAuthActions()
  const { isAuthenticated } = useConvexAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get("next")
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/"

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [code, setCode] = useState("")
  const [notice, setNotice] = useState<string | null>(null)

  async function onVerify(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      const fd = new FormData()
      fd.set("email", email.trim())
      fd.set("code", code.trim())
      fd.set("flow", "email-verification")
      await signIn("password", fd)
    } catch {
      setError("That code is not right or has expired. Check the email, or send a new code.")
    } finally {
      setBusy(false)
    }
  }

  async function resend() {
    setError(null)
    setNotice(null)
    setBusy(true)
    try {
      const fd = new FormData()
      fd.set("email", email.trim())
      fd.set("password", password)
      fd.set("flow", "signIn")
      await signIn("password", fd)
      setNotice("A new code is on its way.")
    } catch (err) {
      setError(friendlyError(err, "signIn"))
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) navigate(safeNext, { replace: true })
  }, [isAuthenticated, navigate, safeNext])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (mode === "signUp" && password !== confirm) {
      setError("The two passwords do not match.")
      return
    }
    setBusy(true)
    try {
      const fd = new FormData()
      fd.set("email", email.trim())
      fd.set("password", password)
      fd.set("flow", mode)
      if (mode === "signUp") fd.set("name", name.trim())
      const result = await signIn("password", fd)
      // Not signed in yet means a verification code was emailed
      if (!result.signingIn) setVerifying(true)
    } catch (err) {
      setError(friendlyError(err, mode))
    } finally {
      setBusy(false)
    }
  }

  const isUp = mode === "signUp"
  if (verifying)
    return (
      <PublicLayout hideActions>
        <div className={styles.wrap}>
          <form className={styles.panel} onSubmit={onVerify} noValidate>
            <h1 className={styles.h1}>Check your email</h1>
            <p className={styles.sub}>
              We sent an 8-digit code to <strong>{email.trim()}</strong>. Enter it below to confirm your email address.
              It may take a minute to arrive. Check your spam folder if you do not see it.
            </p>
            {error && (
              <MessageBar intent="error">
                <MessageBarBody>{error}</MessageBarBody>
              </MessageBar>
            )}
            {notice && (
              <MessageBar intent="success">
                <MessageBarBody>{notice}</MessageBarBody>
              </MessageBar>
            )}
            <Field label="Verification code" required>
              <Input
                value={code}
                onChange={(_, d) => setCode(d.value.replace(/\D/g, "").slice(0, 8))}
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
              />
            </Field>
            <Button
              type="submit"
              appearance="primary"
              size="large"
              className={styles.submit}
              disabled={busy || code.length !== 8}
              icon={busy ? <Spinner size="tiny" /> : undefined}
            >
              Confirm email
            </Button>
            <p className={styles.switch}>
              No code?{" "}
              <Button appearance="transparent" size="small" onClick={resend} disabled={busy}>
                Send a new code
              </Button>
              {" · "}
              <Button appearance="transparent" size="small" onClick={() => { setVerifying(false); setCode("") }}>
                Use a different email
              </Button>
            </p>
          </form>
        </div>
      </PublicLayout>
    )
  return (
    <PublicLayout hideActions>
      <div className={styles.wrap}>
        <form className={styles.panel} onSubmit={onSubmit} noValidate>
          <h1 className={styles.h1}>{isUp ? "Create your account" : "Sign in"}</h1>
          <p className={styles.sub}>
            {isUp
              ? "Free for Texas legal and mental health professionals."
              : "Welcome back to TMHL Navigator."}
          </p>
          {error && (
            <MessageBar intent="error">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          )}
          {isUp && (
            <Field label="Full name" required>
              <Input value={name} onChange={(_, d) => setName(d.value)} autoComplete="name" maxLength={120} />
            </Field>
          )}
          <Field label="Work email" required>
            <Input type="email" value={email} onChange={(_, d) => setEmail(d.value)} autoComplete="email" />
          </Field>
          <Field
            label="Password"
            required
            hint={isUp ? "At least 10 characters, with a letter and a number." : undefined}
          >
            <PasswordInput
              value={password}
              onChange={(_, d) => setPassword(d.value)}
              autoComplete={isUp ? "new-password" : "current-password"}
            />
          </Field>
          {!isUp && (
            <p className={styles.switch} style={{ marginTop: "-8px" }}>
              <Link to="/forgot-password">Forgot password?</Link>
            </p>
          )}
          {isUp && (
            <Field label="Confirm password" required>
              <PasswordInput value={confirm} onChange={(_, d) => setConfirm(d.value)} autoComplete="new-password" />
            </Field>
          )}
          <Button
            type="submit"
            appearance="primary"
            size="large"
            className={styles.submit}
            disabled={busy || !email || !password || (isUp && (!name || !confirm))}
            icon={busy ? <Spinner size="tiny" /> : undefined}
          >
            {isUp ? "Create account" : "Sign in"}
          </Button>
          <p className={styles.switch}>
            {isUp ? (
              <>Already have an account? <Link to={`/signin${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Sign in</Link></>
            ) : (
              <>New to TMHL Navigator? <Link to={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Create an account</Link></>
            )}
          </p>
          <p className={styles.note}>
            Do not enter patient or client information anywhere in this application. Your account stores only your
            professional profile and preferences.
          </p>
        </form>
      </div>
    </PublicLayout>
  )
}
