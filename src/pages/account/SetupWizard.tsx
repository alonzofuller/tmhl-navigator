import {
  Button,
  Checkbox,
  makeStyles,
  MessageBar,
  MessageBarBody,
  Radio,
  RadioGroup,
  tokens,
} from "@fluentui/react-components"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import { draftToArgs, emptyDraft, ProfileFields, type ProfileDraft } from "../../components/account/ProfileFields"
import { PublicLayout } from "../../components/layout/PublicLayout"
import { useThemeContext } from "../../hooks/ThemeContext"
import type { ThemeMode } from "../../types"

const STEPS = ["Welcome", "Your profile", "Your practice", "Appearance", "Finish"]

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
    gap: "20px",
    "@media (max-width: 600px)": { padding: "20px" },
  },
  progress: { display: "flex", gap: "6px" },
  bar: { flex: 1, height: "4px", borderRadius: "2px", backgroundColor: tokens.colorNeutralStroke2 },
  barOn: { backgroundColor: "var(--tmhl-gold)" },
  stepLabel: {
    fontSize: "12px",
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--tmhl-gold)",
    margin: 0,
  },
  h1: { fontSize: "24px", fontWeight: tokens.fontWeightSemibold, margin: 0 },
  p: { margin: 0, color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "22px" },
  list: { margin: 0, paddingLeft: "20px", color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "24px" },
  nav: { display: "flex", justifyContent: "space-between", gap: "12px", marginTop: "8px" },
})

export default function SetupWizard() {
  const styles = useStyles()
  const navigate = useNavigate()
  const me = useQuery(api.profiles.me)
  const save = useMutation(api.profiles.saveProfile)
  const saveTheme = useMutation(api.profiles.setThemePreference)
  const { themeMode, setThemeMode } = useThemeContext()

  const [step, setStep] = useState(0)
  const [accepted, setAccepted] = useState(false)
  const [draft, setDraft] = useState<ProfileDraft>(emptyDraft)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!me || seeded) return
    const p = me.profile
    setDraft({
      displayName: p?.displayName ?? me.name ?? "",
      role: p?.role ?? "",
      organization: p?.organization ?? "",
      barNumber: p?.barNumber ?? "",
      primaryCounty: p?.primaryCounty ?? "",
      practiceAreas: p?.practiceAreas ?? [],
    })
    if (p?.disclaimerAcceptedAt) setAccepted(true)
    setSeeded(true)
  }, [me, seeded])

  const canNext =
    step === 0 ? accepted : step === 1 ? !!draft.displayName.trim() && !!draft.role : step === 2 ? !!draft.primaryCounty : true

  async function finish() {
    setError(null)
    setBusy(true)
    try {
      await save({ ...draftToArgs(draft), completeOnboarding: true, acceptDisclaimer: accepted })
      await saveTheme({ themeMode })
      navigate("/", { replace: true })
    } catch (err) {
      setError(err instanceof ConvexError ? String(err.data) : "Could not save your setup. Try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <PublicLayout hideActions>
      <div className={styles.wrap}>
        <div className={styles.panel}>
          <div className={styles.progress} aria-hidden="true">
            {STEPS.map((s, i) => (
              <div key={s} className={`${styles.bar} ${i <= step ? styles.barOn : ""}`} />
            ))}
          </div>
          <p className={styles.stepLabel}>
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </p>

          {step === 0 && (
            <>
              <h1 className={styles.h1}>Welcome to TMHL Navigator</h1>
              <p className={styles.p}>This short setup tailors the navigator to your work. It takes about a minute.</p>
              <ul className={styles.list}>
                <li>This is a legal reference, not legal advice, and not a case management system.</li>
                <li>Never enter patient or client names, identifiers or case details anywhere in the application.</li>
                <li>Content is in draft pending review by a qualified Texas attorney. Verify statutes and deadlines.</li>
                <li>Contact information may be out of date. Confirm with official sources.</li>
              </ul>
              <Checkbox
                checked={accepted}
                onChange={(_, d) => setAccepted(!!d.checked)}
                label="I understand and will use TMHL Navigator as a professional reference only."
              />
            </>
          )}

          {step === 1 && (
            <>
              <h1 className={styles.h1}>Your profile</h1>
              <p className={styles.p}>Only your professional details. You can change them later under Profile.</p>
              <ProfileFields draft={draft} onChange={setDraft} sections={["identity"]} />
            </>
          )}

          {step === 2 && (
            <>
              <h1 className={styles.h1}>Your practice</h1>
              <p className={styles.p}>We use this to put your county and practice areas first.</p>
              <ProfileFields draft={draft} onChange={setDraft} sections={["practice"]} />
            </>
          )}

          {step === 3 && (
            <>
              <h1 className={styles.h1}>Appearance</h1>
              <p className={styles.p}>Choose how the navigator looks. You can change this any time in Settings.</p>
              <RadioGroup value={themeMode} onChange={(_, d) => setThemeMode(d.value as ThemeMode)}>
                <Radio value="light" label="Light" />
                <Radio value="dark" label="Dark (champagne and light blue)" />
                <Radio value="system" label="Match my computer" />
                <Radio value="high-contrast" label="High contrast" />
              </RadioGroup>
            </>
          )}

          {step === 4 && (
            <>
              <h1 className={styles.h1}>You are all set</h1>
              <p className={styles.p}>
                {draft.displayName}, your navigator is ready. Select Finish to open your dashboard.
              </p>
            </>
          )}

          {error && (
            <MessageBar intent="error">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          )}

          <div className={styles.nav}>
            <Button disabled={step === 0 || busy} onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button appearance="primary" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
                Continue
              </Button>
            ) : (
              <Button appearance="primary" disabled={busy} onClick={finish}>
                {busy ? "Saving..." : "Finish"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
