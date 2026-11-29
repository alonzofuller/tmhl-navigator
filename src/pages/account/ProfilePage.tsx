import { Button, makeStyles, MessageBar, MessageBarBody, Spinner, tokens } from "@fluentui/react-components"
import { useMutation, useQuery } from "convex/react"
import { ConvexError } from "convex/values"
import { useEffect, useState } from "react"
import { api } from "../../../convex/_generated/api"
import { draftToArgs, emptyDraft, ProfileFields, type ProfileDraft } from "../../components/account/ProfileFields"

export const useAccountStyles = makeStyles({
  page: { display: "flex", flexDirection: "column", gap: "24px", width: "100%" },
  h1: { fontSize: "28px", fontWeight: tokens.fontWeightSemibold, margin: 0 },
  sub: { margin: "6px 0 0", color: tokens.colorNeutralForeground2, fontSize: "14px" },
  card: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: "6px",
    padding: "24px",
    maxWidth: "760px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  h2: { fontSize: "18px", fontWeight: tokens.fontWeightSemibold, margin: 0 },
  muted: { margin: 0, color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "22px" },
  row: { display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" },
})

export default function ProfilePage() {
  const styles = useAccountStyles()
  const me = useQuery(api.profiles.me)
  const save = useMutation(api.profiles.saveProfile)
  const [draft, setDraft] = useState<ProfileDraft>(emptyDraft)
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!me) return
    const p = me.profile
    setDraft({
      displayName: p?.displayName ?? me.name ?? "",
      role: p?.role ?? "",
      organization: p?.organization ?? "",
      barNumber: p?.barNumber ?? "",
      primaryCounty: p?.primaryCounty ?? "",
      practiceAreas: p?.practiceAreas ?? [],
    })
  }, [me])

  if (me === undefined) return <Spinner label="Loading profile" />

  async function onSave() {
    setStatus(null)
    setBusy(true)
    try {
      await save(draftToArgs(draft))
      setStatus({ kind: "success", text: "Profile saved." })
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof ConvexError ? String(err.data) : "Could not save. Try again." })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.page}>
      <div>
        <h1 className={styles.h1}>Profile</h1>
        <p className={styles.sub}>Signed in as {me?.email ?? "unknown"}</p>
      </div>
      <div className={styles.card}>
        <h2 className={styles.h2}>Professional details</h2>
        <ProfileFields draft={draft} onChange={setDraft} />
        {status && (
          <MessageBar intent={status.kind}>
            <MessageBarBody>{status.text}</MessageBarBody>
          </MessageBar>
        )}
        <div className={styles.row}>
          <Button appearance="primary" disabled={busy} onClick={onSave}>
            {busy ? "Saving..." : "Save profile"}
          </Button>
        </div>
        <p className={styles.muted}>Your profile never includes patient, client or case information.</p>
      </div>
    </div>
  )
}
