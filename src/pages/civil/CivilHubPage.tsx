import { Link } from "react-router-dom"
import {
  Card,
  Text,
  makeStyles,
  tokens,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  HandLeftRegular,
  ShieldRegular,
  PeopleRegular,
  DocumentRegular,
  ReceiptRegular,
  Scales24Regular,
  PillRegular,
  ArrowExitRegular,
} from "@fluentui/react-icons"
import type { ReactNode } from "react"

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
    maxWidth: "100%",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingHorizontalM,
  },
  moduleCard: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
    textDecoration: "none",
    color: "inherit",
    transition: "box-shadow 150ms",
    ":hover": {
      boxShadow: tokens.shadow8,
    },
  },
  iconRow: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
  },
  icon: {
    color: "var(--tmhl-gold)",
    fontSize: "24px",
  },
})

interface ModuleEntry {
  path: string
  title: string
  subtitle: string
  chapter: string
  icon: ReactNode
  phase: "ready" | "coming"
}

const MODULES: ModuleEntry[] = [
  {
    path: "/civil/voluntary-admission",
    title: "Voluntary Admission",
    subtitle: "Adult voluntary admission, discharge rights, 4-hour window",
    chapter: "Ch. 572",
    icon: <HandLeftRegular />,
    phase: "ready",
  },
  {
    path: "/civil/emergency-detention",
    title: "Emergency Detention",
    subtitle: "Peace officer detention, sworn application, 48-hour limit",
    chapter: "Ch. 573",
    icon: <ShieldRegular />,
    phase: "ready",
  },
  {
    path: "/civil/involuntary-commitment",
    title: "Involuntary Commitment",
    subtitle: "Applications, medical certificates, probable cause, final hearing",
    chapter: "Ch. 574",
    icon: <Scales24Regular />,
    phase: "ready",
  },
  {
    path: "/civil/warrants",
    title: "Mental Health Warrants",
    subtitle: "Emergency detention warrants, OPC — magistrate and probate court",
    chapter: "Ch. 573–574",
    icon: <DocumentRegular />,
    phase: "ready",
  },
  {
    path: "/civil/opc",
    title: "Order of Protective Custody",
    subtitle: "OPC filing, ex parte hearings, probable cause standard",
    chapter: "Ch. 574",
    icon: <ReceiptRegular />,
    phase: "ready",
  },
  {
    path: "/civil/hearings",
    title: "Commitment Hearings",
    subtitle: "Probable cause (72 hr), final hearing, jury trial, standards",
    chapter: "Ch. 574",
    icon: <Scales24Regular />,
    phase: "ready",
  },
  {
    path: "/civil/medication",
    title: "Involuntary Medication",
    subtitle: "Court-ordered medication, capacity determination, patient rights",
    chapter: "§§ 574.104–.106",
    icon: <PillRegular />,
    phase: "ready",
  },
  {
    path: "/civil/discharge",
    title: "Discharge, Release & Appeals",
    subtitle: "Discharge criteria, habeas corpus, outpatient transition",
    chapter: "§§ 574.085–.086",
    icon: <ArrowExitRegular />,
    phase: "ready",
  },
  {
    path: "/civil/extended",
    title: "Extended Services",
    subtitle: "90-day renewal, 12-month extended commitment",
    chapter: "§ 574.035",
    icon: <DocumentRegular />,
    phase: "ready",
  },
  {
    path: "/rights",
    title: "Patient Rights",
    subtitle: "Ch. 576 rights — counsel, communication, treatment, medication",
    chapter: "Ch. 576",
    icon: <PeopleRegular />,
    phase: "ready",
  },
]

const useCardStyles = makeStyles({
  ready: { borderLeft: `3px solid var(--tmhl-gold)` },
  coming: { borderLeft: `3px solid ${tokens.colorNeutralStroke2}`, opacity: 0.7 },
})

function ModuleCard({ mod }: { mod: ModuleEntry }) {
  const styles = useStyles()
  const cardStyles = useCardStyles()

  return (
    <Link to={mod.path} style={{ textDecoration: "none" }}>
    <Card
      className={`${styles.moduleCard} ${mod.phase === "ready" ? cardStyles.ready : cardStyles.coming}`}
      aria-label={`${mod.title} — ${mod.chapter}`}
    >
      <div className={styles.iconRow}>
        <span className={styles.icon}>{mod.icon}</span>
        <Text weight="semibold" size={400}>{mod.title}</Text>
        <Badge appearance="tint" color={mod.phase === "ready" ? "success" : "subtle"} size="small">
          {mod.chapter}
        </Badge>
      </div>
      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{mod.subtitle}</Text>
    </Card>
    </Link>
  )
}

export function CivilHubPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div>
        <Text as="h1" size={700} weight="semibold">Civil Mental Health Law</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Texas Health &amp; Safety Code, Title 7 — Chapters 572–576. Procedures for voluntary admission, emergency detention, court-ordered commitment, medication, and patient rights.
        </Text>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Draft content</strong> — All procedures and statutes in this module carry draft status and require qualified Texas attorney review before professional reliance. Citations reference official TLO statutes; verify current text before filing.
        </MessageBarBody>
      </MessageBar>

      <Text as="h2" size={500} weight="semibold">Modules</Text>
      <div className={styles.grid}>
        {MODULES.map((mod) => (
          <ModuleCard key={mod.path} mod={mod} />
        ))}
      </div>

      <div>
        <Text as="h2" size={500} weight="semibold">Quick reference — commitment pathway</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2 }}>
          Voluntary → Emergency Detention (48 hr) → Application for COMS → OPC → Probable Cause Hearing (72 hr) → Final Hearing (14 days) → Order (inpatient up to 90 days / outpatient)
        </Text>
      </div>
    </div>
  )
}

