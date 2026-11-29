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
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
  },
  timelineRow: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "baseline",
  },
  timelineBadge: {
    flexShrink: 0,
    minWidth: "80px",
  },
})

const CHAPTER_574_STATUTES = [
  "STAT-HSC-574-001", "STAT-HSC-574-003", "STAT-HSC-574-011",
  "STAT-HSC-574-021", "STAT-HSC-574-022", "STAT-HSC-574-025",
  "STAT-HSC-574-031", "STAT-HSC-574-034",
]
const PROC_IDS = ["PROC-010", "PROC-011", "PROC-012", "PROC-013", "PROC-014", "PROC-015"]

export function InvoluntaryCommitmentPage() {
  const styles = useStyles()
  const procedures = PROC_IDS.map((id) => getProcedureById(id)).filter(Boolean)
  const statutes = CHAPTER_574_STATUTES.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Involuntary Commitment</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Involuntary Commitment — Court-Ordered Mental Health Services</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Chapter 574 — Application, medical certificates, OPC, probable cause hearing, final hearing, and orders.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 574</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      {/* Statutory timeline */}
      <div className={styles.timeline}>
        <Text as="h2" size={400} weight="semibold">Statutory timeline (reference — verify before reliance)</Text>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="brand">Day 0</Badge>
          <Text size={300}>Application filed with probate court; two medical certificates attached</Text>
        </div>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="brand">OPC</Badge>
          <Text size={300}>Order of protective custody entered if probable cause + substantial risk of harm</Text>
        </div>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="warning">72 hours</Badge>
          <Text size={300}>Probable cause hearing must be held (excluding Sundays and legal holidays)</Text>
        </div>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="warning">14 days</Badge>
          <Text size={300}>Final hearing on commitment application (from probable cause hearing)</Text>
        </div>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="success">Order</Badge>
          <Text size={300}>Temporary inpatient (up to 90 days) or outpatient services; or application denied</Text>
        </div>
        <div className={styles.timelineRow}>
          <Badge className={styles.timelineBadge} appearance="tint" color="subtle">Renewal</Badge>
          <Text size={300}>Extended order (up to 12 months) requires new application and certificates before 90-day order expires</Text>
        </div>
        <Text size={100} style={{ color: tokens.colorNeutralForeground4 }}>
          Note: Sunday/holiday exclusions apply to 72-hour period. Deadlines subject to continuance for good cause. Confirm current local rules.
        </Text>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedures</Text>
      {procedures.map((p) => p && (
        <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p} />
        </div>
      ))}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable statutes</Text>
      <div className={styles.statutes}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>

      <MessageBar intent="info">
        <MessageBarBody>
          <strong>Defense attorney checklist:</strong> Confirm medical certificates are timely (within 72 hours of application) and facially sufficient; interview proposed patient early; identify whether outpatient services are an available alternative; consider requesting independent psychiatric evaluation under § 574.031(b); check whether jury demand is timely under local rules.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

