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

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  box: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL, borderLeft: "3px solid var(--tmhl-gold)" },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM },
})

export function ExtendedServicesPage() {
  const styles = useStyles()
  const p014 = getProcedureById("PROC-014")
  const p015 = getProcedureById("PROC-015")

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Extended Services</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Extended Mental Health Services</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          § 574.035 (extended inpatient) and § 574.0345 / § 574.036 (court-ordered outpatient) — 90-day renewal and 12-month extended commitment.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">§§ 574.035–.036</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div className={styles.twoCol}>
        <div className={styles.box}>
          <Text weight="semibold">Extended inpatient (§ 574.035)</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            Available after two or more prior commitments (or 90-day inpatient order) and when clear and convincing evidence that the person is likely to cause serious harm. Order may be for up to 12 months. Must file new application and two medical certificates before 90-day order expires.
          </Text>
        </div>
        <div className={styles.box}>
          <Text weight="semibold">Court-ordered outpatient (§§ 574.0345, 574.036)</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            Outpatient commitment with specific treatment requirements — medication, therapy, case management. May follow inpatient order or be ordered independently. LMHA responsible for monitoring compliance. Noncompliance may trigger return to inpatient evaluation.
          </Text>
        </div>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedures</Text>
      {[p014, p015].map((p) => p && (
        <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p} />
        </div>
      ))}

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Timing:</strong> An application for extended services must be filed before the current 90-day order expires. If the application is not filed in time, the facility must discharge the patient even if criteria for extended commitment may be present. Courts may not retroactively authorize extended services.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

