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
  PersonRegular,
  PeopleTeamRegular,
  BookOpenRegular,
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
    ":hover": { boxShadow: tokens.shadow8 },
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
  systemIcon: { color: "var(--tmhl-gold)", fontSize: "24px" },
  systemName: { fontWeight: tokens.fontWeightSemibold },
  systemDesc: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 },
  distinctionBox: {
    background: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
})

const MODULES = [
  {
    path: "/harris/courts",
    icon: <ScalesRegular />,
    label: "Harris County Courts",
    desc: "Probate Court No. 3 (mental health); criminal courts and specialty dockets; County Attorney role",
  },
  {
    path: "/harris/hcpc",
    icon: <BuildingRegular />,
    label: "HCPC & Facilities",
    desc: "UT Harris County Psychiatric Center, NPC, Harris Center — hospital directory and attorney access",
  },
  {
    path: "/harris/warrants",
    icon: <DocumentTextRegular />,
    label: "Warrant & OPC Packet",
    desc: "Harris County emergency warrant application, OPC process, constable service, local forms checklist",
  },
  {
    path: "/harris/hearings",
    icon: <PersonAvailableRegular />,
    label: "Hearings & Docket",
    desc: "Probate Court No. 3 hearing schedule, probable cause and final hearing procedures, medication proceedings",
  },
  {
    path: "/harris/contacts",
    icon: <PhoneRegular />,
    label: "Harris Directory",
    desc: "Courts, County Attorney, DA, Public Defender, Harris Center, HCPC, constables — verified or flagged",
  },
  {
    path: "/harris/hospitals",
    icon: <BookOpenRegular />,
    label: "Hospital Directory",
    desc: "Public and private psychiatric facilities in Harris County — Ch. 573 acceptance, attorney access contacts",
  },
]

const KEY_SYSTEMS = [
  {
    icon: <PeopleTeamRegular />,
    name: "The Harris Center",
    role: "LMHA / Crisis Hub",
    desc: "Harris County LMHA. Operates NPC crisis stabilization, 24/7 crisis line, jail diversion, and state hospital coordination.",
  },
  {
    icon: <BuildingRegular />,
    name: "HCPC",
    role: "Public Psychiatric Hospital",
    desc: "UT Harris County Psychiatric Center. Primary destination for Ch. 573 emergency detentions and Ch. 574 inpatient commitments.",
  },
  {
    icon: <ScalesRegular />,
    name: "Probate Court No. 3",
    role: "Mental Health Court",
    desc: "The designated mental health probate court for Harris County. Handles all Ch. 574 civil commitment matters.",
  },
  {
    icon: <PersonRegular />,
    name: "County Attorney",
    role: "Civil Commitment Prosecution",
    desc: "Harris County Attorney (not DA) files and prosecutes Ch. 574 applications. Contact the mental health division for case matters.",
  },
  {
    icon: <ArrowRoutingRegular />,
    name: "Constable Offices",
    role: "Warrant Service",
    desc: "Harris County constables serve mental health warrants and transport for emergency detentions. 8 precincts — assign by address.",
  },
  {
    icon: <BuildingRegular />,
    name: "NeuroPsychiatric Center",
    role: "Crisis Stabilization",
    desc: "Harris Center-operated crisis stabilization unit co-located with HCPC. Shorter-term alternative to inpatient hospitalization.",
  },
]

export default function HarrisHubPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">Jurisdiction Center</Badge>
          <Badge appearance="outline" color="danger">DRAFT — Attorney Review Required</Badge>
        </div>
        <Title1>Harris County Mental Health Law</Title1>
        <Body1 className={styles.intro}>
          Deep local procedures for Harris County mental health law practice. Harris County is the
          largest county in Texas with a dedicated mental health probate court (Probate Court No. 3),
          the UT Harris County Psychiatric Center (HCPC) as the primary public inpatient facility,
          and the Harris Center for Mental Health and IDD as the LMHA. The County Attorney (not the
          District Attorney) prosecutes civil commitment applications.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> All contact information and
          procedures are unverified drafts. Phone numbers, addresses, program eligibility, and docket
          assignments must be confirmed with official Harris County sources before professional reliance.
        </MessageBarBody>
      </MessageBar>

      <div className={styles.distinctionBox}>
        <Body1Strong>Key Harris County Distinction: County Attorney vs. District Attorney</Body1Strong>
        <Body1>
          In Harris County, the <strong>County Attorney's Office</strong> (not the DA) files and
          prosecutes Ch. 574 civil commitment applications. When researching the opposing party in a
          civil commitment matter or seeking to coordinate on an application, contact the County Attorney's
          Mental Health Division. The DA handles criminal cases with mental health components (competency,
          NGRI, diversion) separately.
        </Body1>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Modules</Title2>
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
        <Title3 className={styles.sectionTitle}>Key Harris County Mental Health Systems</Title3>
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
          <Body1Strong>Practice Note:</Body1Strong> Harris County Probate Court No. 3 is the
          designated mental health court and handles all Ch. 574 matters. Unlike Dallas County
          (which has two probate courts sharing the docket), Harris County has a single dedicated
          mental health probate court — confirm the cause number and judge assignment with
          the Court No. 3 clerk.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

