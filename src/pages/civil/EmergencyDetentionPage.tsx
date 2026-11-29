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
  criteriaBox: {
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
    borderLeft: "3px solid var(--tmhl-gold)",
  },
  criteriaList: {
    margin: `${tokens.spacingVerticalS} 0 0 20px`,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
})

const CHAPTER_573_STATUTES = ["STAT-HSC-573-001", "STAT-HSC-573-002", "STAT-HSC-573-011", "STAT-HSC-573-012", "STAT-HSC-573-021"]
const PROC_IDS = ["PROC-003", "PROC-004", "PROC-005"]

export function EmergencyDetentionPage() {
  const styles = useStyles()
  const procedures = PROC_IDS.map((id) => getProcedureById(id)).filter(Boolean)
  const statutes = CHAPTER_573_STATUTES.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Emergency Detention</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Emergency Detention</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Chapter 573 — Emergency apprehension and detention of persons with mental illness presenting imminent danger.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 573</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      {/* Three-part criteria box */}
      <div className={styles.criteriaBox}>
        <Text as="h2" size={400} weight="semibold">Three-part statutory criteria (§ 573.001)</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground3, display: "block", marginTop: tokens.spacingVerticalXS }}>
          All three must be present for a lawful emergency detention:
        </Text>
        <ol className={styles.criteriaList}>
          <li><Text size={300}><strong>Mental illness</strong> — the person has a mental illness as defined by § 571.003</Text></li>
          <li><Text size={300}><strong>Imminent danger</strong> — the person is likely to cause serious harm to self or others if not immediately detained (not mere dangerousness)</Text></li>
          <li><Text size={300}><strong>No less restrictive alternative</strong> — the person cannot be served without detention at that time</Text></li>
        </ol>
      </div>

      <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL }}>
        <Text as="h2" size={400} weight="semibold">Chapter 573 overview</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, display: "block", marginTop: tokens.spacingVerticalS }}>
          Emergency detention under Ch. 573 is the initial involuntary hold. A peace officer may detain without a warrant (§ 573.001), or any adult may apply to a magistrate for a warrant (§ 573.011–.012). Once a person arrives at a facility, a physician must examine them promptly. Detention without a court order may not exceed 48 hours (§ 573.021). If the physician finds the criteria met, an application for court-ordered mental health services under Ch. 574 may be filed.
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

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>48-hour limit:</strong> Emergency detention without a court order may not exceed 48 hours (§ 573.021). If the facility seeks to hold the person beyond 48 hours, an application for court-ordered services or an OPC must be filed. If neither is filed, the person must be released. Confirm current local rules for county holiday exclusions.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

