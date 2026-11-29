import { Link } from "react-router-dom"
import {
  Card,
  Text,
  MessageBar,
  MessageBarBody,
  makeStyles,
  tokens,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  PersonQuestionMarkRegular,
  DocumentSearchRegular,
  PeopleRegular,
  LockClosedRegular,
  PersonProhibitedRegular,
  ChatWarningRegular,
  Briefcase24Regular,
} from "@fluentui/react-icons"
import type { ReactNode } from "react"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: tokens.spacingHorizontalM },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
    textDecoration: "none",
    color: "inherit",
    borderLeft: "3px solid var(--tmhl-gold)",
    transition: "box-shadow 150ms",
    ":hover": { boxShadow: tokens.shadow8 },
  },
  iconRow: { display: "flex", alignItems: "center", gap: tokens.spacingHorizontalS },
  icon: { color: "var(--tmhl-gold)", fontSize: "22px" },
})

interface Scenario {
  path: string
  title: string
  subtitle: string
  icon: ReactNode
  badge: string
}

const SCENARIOS: Scenario[] = [
  {
    path: "/attorney/unknown-patient-id",
    title: "Unknown Patient ID",
    subtitle: "Patient is at an unknown facility; no ID, no cause number",
    icon: <PersonQuestionMarkRegular />,
    badge: "Scenario 1",
  },
  {
    path: "/attorney/unknown-cause-number",
    title: "Unknown Cause Number",
    subtitle: "Court proceeding exists but attorney has no docket information",
    icon: <DocumentSearchRegular />,
    badge: "Scenario 2",
  },
  {
    path: "/attorney/appointed-counsel-assigned",
    title: "Appointed Counsel Assigned",
    subtitle: "Court-appointed counsel already in place; retained attorney seeks to substitute",
    icon: <PeopleRegular />,
    badge: "Scenario 3",
  },
  {
    path: "/attorney/hospital-cites-hipaa",
    title: "Hospital Cites HIPAA",
    subtitle: "Facility refuses access or records citing HIPAA — available legal responses",
    icon: <LockClosedRegular />,
    badge: "Scenario 4",
  },
  {
    path: "/attorney/patient-cannot-sign",
    title: "Patient Cannot Sign",
    subtitle: "Patient is unable to execute authorization — alternatives and LAR authority",
    icon: <PersonProhibitedRegular />,
    badge: "Scenario 5",
  },
  {
    path: "/attorney/unable-to-communicate",
    title: "Unable to Communicate",
    subtitle: "Patient is sedated, in seclusion, or otherwise unreachable by attorney",
    icon: <ChatWarningRegular />,
    badge: "Scenario 6",
  },
]

function ScenarioCard({ s }: { s: Scenario }) {
  const styles = useStyles()
  return (
    <Link to={s.path} style={{ textDecoration: "none" }}>
    <Card
      className={styles.card}
      aria-label={`${s.title} — ${s.badge}`}
    >
      <div className={styles.iconRow}>
        <span className={styles.icon}>{s.icon}</span>
        <Badge appearance="tint" color="brand" size="small">{s.badge}</Badge>
      </div>
      <Text weight="semibold" size={400}>{s.title}</Text>
      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{s.subtitle}</Text>
    </Card>
    </Link>
  )
}

export function AttorneyHubPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div style={{ display: "flex", alignItems: "center", gap: tokens.spacingHorizontalS }}>
        <Briefcase24Regular style={{ color: "var(--tmhl-gold)", fontSize: "28px" }} />
        <Text as="h1" size={700} weight="semibold">Attorney Access Center</Text>
      </div>

      <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
        Six access-selector scenarios for attorneys entering an active civil mental health proceeding. Each scenario branches to proper steps, local contacts, authority, required documents, and escalation paths. This module covers lawful access procedures — it is not a live patient locator.
      </Text>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Not a patient locator.</strong> This module provides lawful access procedures and document guidance. It does not search hospital databases, court records, or other live systems. Confirm all contact information with official sources before relying on it.
        </MessageBarBody>
      </MessageBar>

      <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL, borderLeft: "3px solid var(--tmhl-gold)" }}>
        <Text as="h2" size={500} weight="semibold">Key distinction: representation vs. substitution</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, display: "block", marginTop: tokens.spacingVerticalS }}>
          <strong>New representation</strong> — no prior counsel exists; attorney enters the case as the first attorney of record. File notice of appearance.<br /><br />
          <strong>Substitution of counsel</strong> — appointed or prior retained counsel exists; incoming attorney must comply with TRCP Rule 10, notify prior counsel, and obtain court approval. The court-appointed attorney's representation does not automatically end when retained counsel appears. Both attorneys must coordinate during the transition period.
        </Text>
      </div>

      <Text as="h2" size={500} weight="semibold">Select your scenario</Text>
      <div className={styles.grid}>
        {SCENARIOS.map((s) => <ScenarioCard key={s.path} s={s} />)}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
        <Text as="h2" size={500} weight="semibold">Also in this section</Text>
        <div style={{ display: "flex", gap: tokens.spacingHorizontalM, flexWrap: "wrap" }}>
          {[
            { label: "Representation & Substitution", path: "/attorney/representation" },
            { label: "Patient ID & Cause Number", path: "/attorney/patient-id" },
            { label: "HIPAA & Confidentiality", path: "/attorney/hipaa" },
            { label: "Records Access", path: "/attorney/records" },
            { label: "Patient Rights & Advocacy", path: "/attorney/rights" },
          ].map((l) => (
            <Link key={l.path} to={l.path} style={{ color: "var(--tmhl-gold)", fontSize: tokens.fontSizeBase300, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
              → {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

