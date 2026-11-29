import {
  Text,
  makeStyles,
  tokens,
  Divider,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"
import { getProcedureById } from "../../data"
import { ProcedureWorkflow } from "../../components/shared/ProcedureWorkflow"
import { StatuteCard } from "../../components/shared/StatuteCard"
import { STATUTES } from "../../data/statutes"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  statutes: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
  box: {
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
    borderLeft: "3px solid var(--tmhl-gold)",
  },
})

const DISCHARGE_STATUTE_IDS = ["STAT-HSC-574-001"]

export function DischargeReleasePage() {
  const styles = useStyles()
  const p030 = getProcedureById("PROC-030")
  const statutes = DISCHARGE_STATUTE_IDS.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Discharge, Release &amp; Appeals</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Discharge, Release &amp; Appeals</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          §§ 574.085–.086 — Discharge criteria, facility-initiated release, habeas corpus, outpatient transition.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">§§ 574.085–.086</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div className={styles.box}>
        <Text as="h2" size={400} weight="semibold">Discharge and release pathways</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, display: "block", marginTop: tokens.spacingVerticalS }}>
          A patient under a court commitment order may be discharged or released through several pathways: (1) facility-initiated discharge when criteria for continued commitment are no longer met (§ 574.085); (2) court-ordered discharge on motion or at a scheduled review; (3) transition to outpatient services; (4) habeas corpus petition challenging the legality of commitment. Discharge must be reported to the committing court. The facility may discharge to outpatient services rather than unconditional release.
        </Text>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: tokens.spacingHorizontalM }}>
        {[
          {
            title: "Facility discharge (§ 574.085)",
            body: "Medical director may discharge when criteria for commitment are no longer met. Must notify committing court within 24 hours.",
          },
          {
            title: "Court-ordered discharge",
            body: "Patient or attorney may motion for discharge. Court reviews whether criteria still met. Can be ordered at any time.",
          },
          {
            title: "Habeas corpus",
            body: "Unlawful detention challenge. Filed in district court with jurisdiction. Challenges legality of commitment, not medical merits alone.",
          },
        ].map((item) => (
          <div key={item.title} style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM }}>
            <Text weight="semibold" size={300}>{item.title}</Text>
            <Text size={200} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground3 }}>{item.body}</Text>
          </div>
        ))}
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedure</Text>
      {p030 && (
        <div style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p030} />
        </div>
      )}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable statutes</Text>
      <div className={styles.statutes}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>

      <MessageBar intent="info">
        <MessageBarBody>
          <strong>Habeas corpus route:</strong> A writ of habeas corpus challenging a civil mental health commitment is filed in the district court of the county of commitment under Art. 11.01 et seq., CCP. The burden is on the state to justify continued detention. This is a legal challenge — it does not require proving the commitment criteria are no longer met, only that the detention itself is unlawful. Seek qualified Texas habeas counsel for strategy.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

