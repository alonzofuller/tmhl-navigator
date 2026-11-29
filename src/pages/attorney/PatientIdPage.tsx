import {
  Text,
  makeStyles,
  tokens,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  resourceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: tokens.spacingHorizontalM },
  resource: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM, borderLeft: "3px solid var(--tmhl-gold)", display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS },
})

const RESOURCES = [
  { title: "County probate court clerk", desc: "Cause number, judge, appointed counsel, hearing dates. Search by name and DOB.", for: "Court proceeding" },
  { title: "Local Mental Health Authority (LMHA)", desc: "Crisis referrals and transport — may know facility even before court filing.", for: "Emergency detention" },
  { title: "Facility legal/privacy department", desc: "Confirm presence via § 574.003(c) letter. Not the admissions desk.", for: "Facility access" },
  { title: "County jail mental health liaison", desc: "Transfers from jail to facility; booking records.", for: "Jail-to-hospital transfers" },
  { title: "Texas HHSC Office of Consumer Services", desc: "Assistance locating state hospital placements.", for: "State hospital" },
]

export function PatientIdPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>Patient ID &amp; Cause Number</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Patient Identification &amp; Cause Number</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          How to locate a court proceeding, identify a patient's facility, and obtain docket information — using only lawful, authorized sources.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="brand">Attorney Access</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Not a live patient search.</strong> This module describes lawful information-gathering pathways. It does not search hospital systems, court databases, or state registries in real time. All contact information must be verified with official sources before use.
        </MessageBarBody>
      </MessageBar>

      <Text as="h2" size={500} weight="semibold">Official sources by situation</Text>
      <div className={styles.resourceGrid}>
        {RESOURCES.map((r) => (
          <div key={r.title} className={styles.resource}>
            <Badge appearance="tint" size="small">{r.for}</Badge>
            <Text weight="semibold" size={300}>{r.title}</Text>
            <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{r.desc}</Text>
          </div>
        ))}
      </div>

      <Text size={300} style={{ color: tokens.colorNeutralForeground2 }}>
        For step-by-step workflows, use the scenario selectors:
      </Text>
      <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
        <Link to="/attorney/unknown-patient-id" style={{ color: "var(--tmhl-gold)", textDecoration: "none" }}>→ Scenario 1: Unknown Patient ID</Link>
        <Link to="/attorney/unknown-cause-number" style={{ color: "var(--tmhl-gold)", textDecoration: "none" }}>→ Scenario 2: Unknown Cause Number</Link>
      </div>
    </div>
  )
}

