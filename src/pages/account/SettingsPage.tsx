import { useAuthActions } from "@convex-dev/auth/react"
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Field,
  Input,
  Radio,
  RadioGroup,
} from "@fluentui/react-components"
import { useMutation, useQuery } from "convex/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import { useThemeContext } from "../../hooks/ThemeContext"
import type { ThemeMode } from "../../types"
import { useAccountStyles } from "./ProfilePage"
import { timeLeftLabel, useNow } from "../../components/trial/trialTime"

export default function SettingsPage() {
  const styles = useAccountStyles()
  const navigate = useNavigate()
  const { signOut } = useAuthActions()
  const me = useQuery(api.profiles.me)
  const access = useQuery(api.access.status)
  const now = useNow(60_000)
  const saveTheme = useMutation(api.profiles.setThemePreference)
  const deleteAccount = useMutation(api.profiles.deleteMyAccount)
  const { themeMode, setThemeMode } = useThemeContext()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmText, setConfirmText] = useState("")
  const [busy, setBusy] = useState(false)

  async function onTheme(mode: ThemeMode) {
    setThemeMode(mode)
    try {
      await saveTheme({ themeMode: mode })
    } catch {
      // Theme still applies locally if saving fails
    }
  }

  async function onSignOut() {
    navigate("/", { replace: true })
    await signOut()
  }

  async function onDelete() {
    setBusy(true)
    try {
      await deleteAccount()
      await signOut()
      navigate("/", { replace: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.page}>
      <div>
        <h1 className={styles.h1}>Settings</h1>
        <p className={styles.sub}>Appearance, setup and account.</p>
      </div>

      <section className={styles.card}>
        <h2 className={styles.h2}>Appearance</h2>
        <RadioGroup value={themeMode} onChange={(_, d) => onTheme(d.value as ThemeMode)}>
          <Radio value="light" label="Light" />
          <Radio value="dark" label="Dark (champagne and light blue)" />
          <Radio value="system" label="Match my computer" />
          <Radio value="high-contrast" label="High contrast" />
        </RadioGroup>
      </section>

      <section className={styles.card}>
        <h2 className={styles.h2}>Subscription</h2>
        {access?.plan === "owner" && <p className={styles.muted}>Owner account. Full access, no trial.</p>}
        {access?.plan === "subscribed" && <p className={styles.muted}>Subscribed. You have full access.</p>}
        {access?.plan === "trial" && (
          <>
            <p className={styles.muted}>
              <strong>Free trial.</strong>{" "}
              {access.trialEndsAt > now
                ? `${timeLeftLabel(access.trialEndsAt - now)} left. Ends ${new Date(access.trialEndsAt).toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}.`
                : "Ended."}
            </p>
            <p className={styles.muted}>
              Price: not set yet. It will be shared with you before anything is charged. When the trial ends, the app
              locks and shows a request form. Your account and profile are kept, and access returns as soon as your
              subscription is active.
            </p>
            <p className={styles.muted}>
              {access.requestedSubscription
                ? "Subscription requested. You are on the waiting list."
                : "You have not requested a subscription yet."}
            </p>
            <div className={styles.row}>
              <Button onClick={() => navigate("/subscribe")}>
                {access.requestedSubscription ? "View my request" : "Request to subscribe"}
              </Button>
            </div>
          </>
        )}
      </section>

      <section className={styles.card}>
        <h2 className={styles.h2}>Setup</h2>
        <p className={styles.muted}>Run the setup wizard again to change your role, county and practice areas.</p>
        <div className={styles.row}>
          <Button onClick={() => navigate("/welcome")}>Run setup wizard</Button>
          <Button onClick={() => navigate("/profile")}>Edit profile</Button>
        </div>
      </section>

      <section className={styles.card}>
        <h2 className={styles.h2}>Account</h2>
        <p className={styles.muted}>Signed in as {me?.email ?? "..."}</p>
        <div className={styles.row}>
          <Button appearance="primary" onClick={onSignOut}>
            Sign out
          </Button>
          <Button onClick={() => setConfirmOpen(true)}>Delete my account</Button>
        </div>
      </section>

      <section className={styles.card}>
        <h2 className={styles.h2}>Data and privacy</h2>
        <p className={styles.muted}>
          TMHL Navigator stores your email, a securely hashed password, your professional profile and your appearance
          preference. It does not store patient, client or case information, and it is not a case management system.
          Bookmarks are kept only in this browser.
        </p>
      </section>

      <Dialog open={confirmOpen} onOpenChange={(_, d) => setConfirmOpen(d.open)}>
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Delete your account?</DialogTitle>
            <DialogContent>
              <p>This permanently deletes your account and profile. It cannot be undone.</p>
              <Field label='Type "DELETE" to confirm'>
                <Input value={confirmText} onChange={(_, d) => setConfirmText(d.value)} />
              </Field>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
              <Button appearance="primary" disabled={confirmText !== "DELETE" || busy} onClick={onDelete}>
                Delete permanently
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  )
}
