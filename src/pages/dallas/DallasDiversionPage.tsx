import {
  makeStyles,
  tokens,
  Title1,
  Title2,
  Body1,
  Body1Strong,
  Card,
  CardHeader,
  MessageBar,
  MessageBarBody,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  TabList,
  Tab,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  ArrowRoutingRegular,
  PersonRegular,
  PhoneRegular,
  CheckmarkCircleRegular,
  ScalesRegular,
} from "@fluentui/react-icons"
import { useState } from "react"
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
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginBottom: tokens.spacingVerticalS,
  },
  tabContent: {
    marginTop: tokens.spacingVerticalL,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  programCard: {
    borderLeft: `4px solid var(--tmhl-gold)`,
  },
  cardBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  stepList: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  step: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "flex-start",
  },
  stepNumber: {
    minWidth: "32px",
    height: "32px",
    borderRadius: 0,
    background: "transparent",
    color: "var(--tmhl-gold)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    flexShrink: 0,
  },
  stepContent: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  checkItem: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "flex-start",
  },
  checkIcon: { color: tokens.colorPaletteGreenForeground1, marginTop: "2px", flexShrink: 0 },
  phoneScript: {
    background: tokens.colorNeutralBackground3,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    fontFamily: "monospace",
    fontSize: tokens.fontSizeBase200,
    whiteSpace: "pre-wrap",
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalS,
  },
})

type TabValue = "pr-bond" | "misd-court" | "dallas-deflects" | "fuse"

const PR_BOND_STEPS = [
  {
    n: "1",
    title: "Identify Eligibility at Magistration or Arraignment",
    body: "Review the client's mental health history and current presentation. Art. 17.032 creates a presumption of personal bond for nonviolent misdemeanor defendants with mental illness. For felonies, there is no statutory presumption but a motion is still appropriate.",
  },
  {
    n: "2",
    title: "Request Mental Health Assessment from Pretrial Services",
    body: "Contact Dallas County Pretrial Services (mental health unit) and request a mental health assessment. The assessment supports the bond motion and helps identify appropriate treatment conditions. Phone: (214) 653-7008 (unverified — confirm).",
  },
  {
    n: "3",
    title: "File Motion for Personal Bond with Mental Health Conditions",
    body: "File a written motion citing Art. 17.032 (misdemeanor) or Art. 17.03 (felony personal bond). Attach the Pretrial Services assessment and any supporting mental health documentation. Request specific treatment conditions rather than leaving them open.",
  },
  {
    n: "4",
    title: "Court Hearing on Bond Motion",
    body: "Present the bond motion at the next available hearing. Emphasize the mental health treatment plan, supervision conditions, and community ties. Metrocare can provide a letter of commitment to treatment services.",
  },
  {
    n: "5",
    title: "Post-Release Monitoring",
    body: "Pretrial Services or Metrocare monitors treatment compliance as a condition of bond. Non-compliance can result in bond revocation. Keep the client engaged in treatment and promptly notify the court of any compliance issues before the court discovers them.",
  },
]

const FUSE_STEPS = [
  {
    n: "1",
    title: "Identify Frequent-User Clients",
    body: "FUSE is for clients who have been cycling through multiple crisis systems — jail, emergency psychiatric services, and homeless shelters. Document the history of system involvement.",
  },
  {
    n: "2",
    title: "Referral through Metrocare or the LMHA",
    body: "FUSE referrals go through Metrocare or the NTBHA coordination system. Contact Metrocare's outreach team. FUSE is not a court-based program — it operates outside the criminal court process.",
  },
  {
    n: "3",
    title: "Housing Placement",
    body: "FUSE places clients in permanent supportive housing with wraparound services. The housing-first model does not require sobriety or treatment compliance as a precondition to housing.",
  },
]

export default function DallasDiversionPage() {
  const styles = useStyles()
  const [tab, setTab] = useState<TabValue>("pr-bond")

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Criminal</Badge>
          <Badge appearance="outline">Diversion & Bonds</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Dallas County Diversion & Mental Health Bonds</Title1>
        <Body1>
          Dallas County has multiple pathways to divert defendants with mental illness from traditional
          prosecution or incarceration. These range from pre-arrest diversion (Dallas Deflects) through
          mental health PR bonds, misdemeanor mental health court, the SET specialty court, and
          housing-focused programs (FUSE). Pathways are distinct; know which applies to the matter.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> Program availability, eligibility,
          and referral procedures must be confirmed with the relevant agency before reliance.
        </MessageBarBody>
      </MessageBar>

      <TabList
        selectedValue={tab}
        onTabSelect={(_, data) => setTab(data.value as TabValue)}
      >
        <Tab value="pr-bond">Mental Health PR Bond</Tab>
        <Tab value="misd-court">Misdemeanor MH Court</Tab>
        <Tab value="dallas-deflects">Dallas Deflects</Tab>
        <Tab value="fuse">FUSE (Housing)</Tab>
      </TabList>

      {tab === "pr-bond" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Mental Health Personal Bond</Title2>
          <Body1>
            Texas Code of Criminal Procedure Art. 17.032 creates a statutory presumption in favor of
            release on personal bond for defendants with mental illness charged with a nonviolent
            misdemeanor. The bond may include mental health treatment as a condition of release.
            Dallas County Pretrial Services (mental health unit) conducts assessments and monitors
            compliance.
          </Body1>
          <div className={styles.stepList}>
            {PR_BOND_STEPS.map((s) => (
              <div key={s.n} className={styles.step}>
                <div className={styles.stepNumber}>{s.n}</div>
                <div className={styles.stepContent}>
                  <Body1Strong>{s.title}</Body1Strong>
                  <Body1>{s.body}</Body1>
                </div>
              </div>
            ))}
          </div>
          <MessageBar intent="info">
            <MessageBarBody>
              <Body1Strong>Legal Authority:</Body1Strong> TCCP Art. 17.032 (misdemeanor mental health release);
              Art. 17.03 (personal bond, all cases); Art. 17.032(b) states the magistrate shall release a
              defendant on personal bond unless the defendant is charged with a violent offense or has a history
              that justifies denial.
            </MessageBarBody>
          </MessageBar>
          <Accordion collapsible>
            <AccordionItem value="phone-pretrial">
              <AccordionHeader icon={<PhoneRegular />}>
                Phone Script: Requesting a Mental Health Assessment from Pretrial Services
              </AccordionHeader>
              <AccordionPanel>
                <div className={styles.phoneScript}>{`"Good morning/afternoon. This is [your name], defense counsel for [client name], who is currently detained at [facility] on cause number [if known].

My client has a mental illness — [briefly describe if appropriate without privilege concern] — and I believe they are eligible for a personal bond under Art. 17.032 / Art. 17.03.

I'd like to request a mental health assessment from your office to support a bond motion. Can you tell me:
  1. What is the process for requesting an assessment?
  2. How long does the assessment take?
  3. Who should I coordinate with on the treatment plan?

My contact information is [phone / email]."`}</div>
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </div>
      )}

      {tab === "misd-court" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Dallas County Misdemeanor Mental Health Court</Title2>
          <Body1>
            Dallas County maintains a misdemeanor mental health docket in its Criminal Courts at Law.
            The court handles misdemeanor defendants with mental illness and coordinates with Pretrial
            Services and Metrocare for treatment-based dispositions. The presiding court assignment
            changes periodically — verify with the district clerk before filing.
          </Body1>
          <MessageBar intent="warning">
            <MessageBarBody>
              <Body1Strong>Docket Assignment Changes.</Body1Strong> The specific Criminal Court at Law
              that presides over the mental health docket rotates. Call the Dallas County district clerk
              at (214) 653-5800 to confirm the current assignment before appearing.
            </MessageBarBody>
          </MessageBar>
          <div className={styles.grid} style={{ marginTop: tokens.spacingVerticalM }}>
            <Card className={styles.programCard}>
              <CardHeader
                image={<ScalesRegular />}
                header={<Body1Strong>Eligibility</Body1Strong>}
              />
              <div className={styles.cardBody}>
                {[
                  "Charged with a Class A or B misdemeanor in Dallas County",
                  "Mental illness is a significant factor in the offense",
                  "Willing to participate in mental health treatment",
                  "No prior history that bars the program (verify)",
                ].map((e) => (
                  <div key={e} className={styles.checkItem}>
                    <CheckmarkCircleRegular className={styles.checkIcon} />
                    <Body1>{e}</Body1>
                  </div>
                ))}
              </div>
            </Card>
            <Card className={styles.programCard}>
              <CardHeader
                image={<ArrowRoutingRegular />}
                header={<Body1Strong>Referral Process</Body1Strong>}
              />
              <div className={styles.cardBody}>
                {[
                  "Raise mental health court eligibility at first appearance or arraignment",
                  "Contact the district clerk to confirm which court has the MH docket",
                  "Request Pretrial Services mental health assessment",
                  "Defense and prosecutor reach agreement on diversion terms",
                  "Appear before the mental health docket court",
                ].map((e) => (
                  <div key={e} className={styles.checkItem}>
                    <CheckmarkCircleRegular className={styles.checkIcon} />
                    <Body1>{e}</Body1>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <Body1>
            For felony defendants with serious mental illness, see the{" "}
            <Link to="/dallas/set">SET Program page</Link> — the SET court handles felony cases
            through the criminal district court with mental health jurisdiction.
          </Body1>
        </div>
      )}

      {tab === "dallas-deflects" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Dallas Deflects</Title2>
          <Body1>
            Dallas Deflects is a pre-arrest diversion program operated in partnership between the Dallas
            Police Department and Metrocare Services. Law enforcement officers divert persons in mental
            health or substance use crisis to treatment at the point of contact — before arrest.
          </Body1>
          <MessageBar intent="info">
            <MessageBarBody>
              <Body1Strong>Attorney Role:</Body1Strong> Dallas Deflects operates before arrest. Attorneys
              are generally not involved at this stage. If a client was deflected but later arrested
              for the same incident, the deflection history may be relevant to bond, diversion, and
              mitigation arguments.
            </MessageBarBody>
          </MessageBar>
          <div className={styles.grid} style={{ marginTop: tokens.spacingVerticalM }}>
            <Card className={styles.programCard}>
              <CardHeader
                image={<ArrowRoutingRegular />}
                header={<Body1Strong>How Dallas Deflects Works</Body1Strong>}
              />
              <div className={styles.cardBody}>
                {[
                  "Law enforcement officer encounters person in mental health or SUD crisis",
                  "Officer uses Dallas Deflects protocol to initiate diversion",
                  "Mobile crisis team (Metrocare) is deployed if appropriate",
                  "Person is transported to crisis stabilization or treatment instead of jail",
                  "No arrest is made; no criminal record from the deflection event",
                ].map((e) => (
                  <div key={e} className={styles.checkItem}>
                    <CheckmarkCircleRegular className={styles.checkIcon} />
                    <Body1>{e}</Body1>
                  </div>
                ))}
              </div>
            </Card>
            <Card className={styles.programCard}>
              <CardHeader
                image={<PersonRegular />}
                header={<Body1Strong>Target Population</Body1Strong>}
              />
              <div className={styles.cardBody}>
                <Body1>
                  Persons encountered by law enforcement in Dallas County who are in a mental health
                  or substance use crisis, have committed a nonviolent offense or no offense, and
                  do not have active warrants preventing diversion.
                </Body1>
                <Body1 style={{ color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 }}>
                  Violent offenses and active warrants may affect diversion eligibility — verify current policy.
                </Body1>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === "fuse" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>FUSE — Frequent Users Systems Engagement</Title2>
          <Body1>
            FUSE is a housing-first diversion program for individuals with serious mental illness who
            are frequent users of multiple crisis systems — jail, emergency psychiatric services, and
            homeless shelters. FUSE places participants in permanent supportive housing with wraparound
            mental health services. It is not a court-based program and operates outside the criminal
            court process.
          </Body1>
          <div className={styles.stepList}>
            {FUSE_STEPS.map((s) => (
              <div key={s.n} className={styles.step}>
                <div className={styles.stepNumber}>{s.n}</div>
                <div className={styles.stepContent}>
                  <Body1Strong>{s.title}</Body1Strong>
                  <Body1>{s.body}</Body1>
                </div>
              </div>
            ))}
          </div>
          <MessageBar intent="info">
            <MessageBarBody>
              FUSE outcomes are tracked by NTBHA. For referrals, contact Metrocare Services
              at (214) 743-1200 (unverified — confirm current intake process).
            </MessageBarBody>
          </MessageBar>
        </div>
      )}
    </div>
  )
}

