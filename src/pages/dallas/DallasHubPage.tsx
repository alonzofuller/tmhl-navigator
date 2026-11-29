import {
  makeStyles,
  tokens,
  Title1,
  Title2,
  Title3,
  Body1,
  Body1Strong,
  Card,
  CardHeader,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  BuildingRegular,
  ScalesRegular,
  PersonAvailableRegular,
  ArrowRoutingRegular,
  DocumentTextRegular,
  PhoneRegular,
  LocationRegular,
  PeopleTeamRegular,
  VehicleCarRegular,
  HomePerson20Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  page: {
    maxWidth: "100%",
    margin: "0 auto",
    padding: tokens.spacingVerticalXL,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXL,
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    alignItems: "center",
  },
  intro: {
    color: tokens.colorNeutralForeground2,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  moduleCard: {
    display: "block",
    textDecoration: "none",
    borderLeft: `4px solid var(--tmhl-gold)`,
    transition: "box-shadow 0.15s ease",
    ":hover": {
      boxShadow: tokens.shadow8,
    },
  },
  cardBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  cardDesc: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalS,
  },
  systemGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  systemCard: {
    padding: tokens.spacingVerticalM,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  systemIcon: {
    color: "var(--tmhl-gold)",
    fontSize: "24px",
  },
  systemName: {
    fontWeight: tokens.fontWeightSemibold,
  },
  systemDesc: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  draftNote: {
    marginTop: tokens.spacingVerticalS,
  },
})

const MODULES = [
  {
    path: "/dallas/courts",
    icon: <ScalesRegular />,
    label: "Dallas Courts",
    desc: "Probate Courts (civil commitment), Criminal District Court (SET), Misdemeanor Courts (MH docket)",
  },
  {
    path: "/dallas/crisis",
    icon: <PhoneRegular />,
    label: "Crisis Services",
    desc: "Metrocare crisis line, Dallas Deflects, mobile crisis response, Parkland Behavioral Health",
  },
  {
    path: "/dallas/set",
    icon: <PersonAvailableRegular />,
    label: "SET Program",
    desc: "Stepped Enhancement Track — felony mental health specialty court, eligibility, referral process",
  },
  {
    path: "/dallas/diversion",
    icon: <ArrowRoutingRegular />,
    label: "Diversion & Bonds",
    desc: "Mental health PR bonds (Art. 17.032), Dallas Deflects, misdemeanor mental health court, FUSE",
  },
  {
    path: "/dallas/contacts",
    icon: <BuildingRegular />,
    label: "Dallas Directory",
    desc: "Courts, DA, Public Defender, Metrocare, NTBHA, Parkland, Pretrial Services — verified or flagged",
  },
  {
    path: "/dallas/procedures",
    icon: <DocumentTextRegular />,
    label: "Local Procedures",
    desc: "Dallas-specific civil commitment practice, local rules, docket procedures",
  },
]

const KEY_SYSTEMS = [
  {
    icon: <PeopleTeamRegular />,
    name: "Metrocare Services",
    role: "LMHA / Crisis Hub",
    desc: "Dallas County Local Mental Health Authority. 24/7 crisis line, emergency psychiatric referrals, jail diversion coordination.",
  },
  {
    icon: <BuildingRegular />,
    name: "NTBHA",
    role: "Regional Authority",
    desc: "North Texas Behavioral Health Authority. Oversees LMHAs and state hospital access across 11 counties including Dallas.",
  },
  {
    icon: <BuildingRegular />,
    name: "Parkland Behavioral Health",
    role: "Public Psychiatric Facility",
    desc: "Primary public inpatient psychiatric facility. Receives most Ch. 573 emergency detentions in Dallas County.",
  },
  {
    icon: <VehicleCarRegular />,
    name: "Dallas Deflects",
    role: "Law Enforcement Diversion",
    desc: "Pre-arrest diversion program. Law enforcement diverts persons in mental health crisis to treatment instead of jail.",
  },
  {
    icon: <HomePerson20Regular />,
    name: "FUSE",
    role: "Housing-First Diversion",
    desc: "Frequent Users Systems Engagement. Permanent supportive housing for individuals cycling through jail, crisis, and shelters.",
  },
  {
    icon: <LocationRegular />,
    name: "Dallas Pretrial Services",
    role: "Bond & Monitoring",
    desc: "Mental health assessments at magistration. Screens for MH PR bonds and monitors treatment conditions.",
  },
]

export default function DallasHubPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Jurisdiction Center</Badge>
          <Badge appearance="outline" color="danger">DRAFT — Attorney Review Required</Badge>
        </div>
        <Title1>Dallas County Mental Health Law</Title1>
        <Body1 className={styles.intro}>
          Deep local procedures, specialized courts, diversion programs, crisis services, and
          verified agency contacts for Dallas County mental health law practice. Dallas County operates
          multiple specialty courts including the Stepped Enhancement Track (SET) for felony defendants
          with serious mental illness, and coordinates crisis and diversion through Metrocare and NTBHA.
        </Body1>
      </div>

      <MessageBar intent="warning" className={styles.draftNote}>
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> All contact information and
          procedures are unverified drafts. Phone numbers, addresses, program eligibility requirements,
          and docket assignments must be confirmed with official Dallas County sources before professional reliance.
          Contact details marked "(unverified-draft)" reflect publicly available information not independently confirmed.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Dallas County Modules</Title2>
        <div className={styles.grid}>
          {MODULES.map((m) => (
            <Link key={m.path} to={m.path} style={{ textDecoration: "none" }}>
              <Card className={styles.moduleCard}>
                <CardHeader
                  image={m.icon}
                  header={<Body1Strong>{m.label}</Body1Strong>}
                />
                <div className={styles.cardBody}>
                  <span className={styles.cardDesc}>{m.desc}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <Title3 className={styles.sectionTitle}>Key Dallas Mental Health Systems</Title3>
        <div className={styles.systemGrid}>
          {KEY_SYSTEMS.map((s) => (
            <div key={s.name} className={styles.systemCard}>
              <span className={styles.systemIcon}>{s.icon}</span>
              <div className={styles.systemName}>{s.name}</div>
              <Badge appearance="tint" size="small">{s.role}</Badge>
              <div className={styles.systemDesc}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <MessageBar intent="info">
        <MessageBarBody>
          <Body1Strong>Practice Note:</Body1Strong> Dallas County civil commitment matters are
          filed in one of the two Probate Courts. Confirm which court has jurisdiction over the
          specific matter before appearing. The SET program and misdemeanor mental health docket
          are in the criminal courts — referral processes differ substantially from civil commitment.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

