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
})

const CHAPTER_572_STATUTES = ["STAT-HSC-572-001", "STAT-HSC-572-002", "STAT-HSC-572-004"]
const PROC_IDS = ["PROC-001", "PROC-002"]

export function VoluntaryAdmissionPage() {
  const styles = useStyles()
  const procedures = PROC_IDS.map((id) => getProcedureById(id)).filter(Boolean)
  const statutes = CHAPTER_572_STATUTES.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Voluntary Admission</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Voluntary Mental Health Admission</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Chapter 572 — Voluntary inpatient and outpatient mental health services; rights to consent and discharge.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 572</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL }}>
        <Text as="h2" size={500} weight="semibold">Chapter 572 overview</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, marginTop: tokens.spacingVerticalS, display: "block" }}>
          Chapter 572 governs voluntary admission to inpatient mental health facilities. A competent adult may apply for voluntary admission and retains the right to request discharge at any time. The facility must release the patient within 4 hours of a discharge request or initiate emergency detention proceedings (§ 572.004(c)). Voluntary status does not affect legal competency — hospitalization alone does not establish incapacity (see § 576.002).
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
          <strong>Key point for attorneys:</strong> A voluntary patient who requests discharge must be released within 4 hours or the facility must initiate emergency detention (§ 572.004(c)). If the facility delays or refuses without initiating emergency detention, consider immediate legal action. See <Link to="/civil/emergency-detention">Emergency Detention</Link> for the Ch. 573 pathway.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

