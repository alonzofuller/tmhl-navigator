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
  Divider,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  CheckmarkCircleRegular,
  DismissCircleRegular,
  ScalesRegular,
  PersonRegular,
  DocumentTextRegular,
  PhoneRegular,
} from "@fluentui/react-icons"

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
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: tokens.spacingVerticalM,
    "@media (max-width: 600px)": { gridTemplateColumns: "1fr" },
  },
  criteriaCard: {
    padding: tokens.spacingVerticalM,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  criteriaTitle: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "center",
    fontWeight: tokens.fontWeightSemibold,
  },
  checkItem: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "flex-start",
  },
  checkIcon: { color: tokens.colorPaletteGreenForeground1, marginTop: "2px", flexShrink: 0 },
  xIcon: { color: tokens.colorPaletteRedForeground1, marginTop: "2px", flexShrink: 0 },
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
  trackGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  trackCard: {
    borderLeft: `4px solid var(--tmhl-gold)`,
  },
  trackBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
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

const ELIGIBILITY = [
  "Charged with a felony offense in Dallas County",
  "Diagnosed with a serious mental illness (schizophrenia, bipolar disorder, major depressive disorder, or similar)",
  "Mental illness is a significant factor related to the offense",
  "Competent to stand trial, or expected to be restorable within a reasonable time",
  "Willing to participate voluntarily in the program",
  "Not currently charged with a capital offense (verify current policy)",
]

const EXCLUSIONS = [
  "Capital murder charges (presumptive exclusion — verify current policy)",
  "Serious bodily injury or death resulted from offense in some tracks (verify)",
  "Primary diagnosis is substance use disorder without co-occurring serious mental illness",
  "Sex offenders in some housing tracks (verify current policy)",
  "Active ICE detainer or immigration hold (may affect eligibility)",
]

const TRACKS = [
  {
    name: "Pre-Plea Track",
    desc: "Defendant enters SET before entering a plea. Successful completion may result in dismissal or reduced charges — specific outcome negotiated with the prosecutor.",
    notes: "Requires prosecutor consent. Commonly available for non-violent or lower-level felonies.",
  },
  {
    name: "Post-Plea Track",
    desc: "Defendant pleads guilty and is placed on deferred adjudication or probation with SET as a condition of community supervision.",
    notes: "Sentence or deferred term runs; successful completion may result in early termination or discharge.",
  },
]

const REFERRAL_STEPS = [
  {
    n: "1",
    title: "Identify Potential Eligibility at Arraignment or First Appearance",
    body: "Defense counsel should conduct a mental health intake screening at first contact. If the client has a history of serious mental illness or is showing symptoms, raise SET eligibility at arraignment before the matter proceeds in a standard court.",
  },
  {
    n: "2",
    title: "Contact the Dallas County Mental Health Court Coordinator",
    body: "Call the Dallas County Mental Health Court (Frank Crowley Courts Building) to request information about the SET program and referral process. Ask about current track availability and intake procedures. Phone: (214) 653-5800 (unverified — confirm).",
  },
  {
    n: "3",
    title: "Obtain Mental Health Evaluation",
    body: "An evaluation documenting the serious mental illness diagnosis and its relationship to the offense will be required. Coordinate with Metrocare or another qualified provider for the evaluation. The court coordinator can advise on accepted evaluators.",
  },
  {
    n: "4",
    title: "Secure Prosecutor's Consent",
    body: "Contact the DA Mental Health Division to discuss SET referral. The prosecutor must agree to the diversion, particularly for the pre-plea track. Provide the mental health evaluation and offense background. Phone: (214) 653-3600 (unverified — confirm DA MH Division direct line).",
  },
  {
    n: "5",
    title: "File Referral Paperwork with the Court",
    body: "Complete and file the SET application/referral form required by the Dallas County Mental Health Court. The court coordinator will advise on required documents.",
  },
  {
    n: "6",
    title: "Attend Intake Hearing",
    body: "Client appears before the SET court for an intake hearing. The judge confirms eligibility, explains program requirements, and enters the SET order. The client must voluntarily agree to participate.",
  },
]

export default function DallasSETPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Criminal</Badge>
          <Badge appearance="outline">Specialty Court</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Stepped Enhancement Track (SET)</Title1>
        <Body1>
          The Stepped Enhancement Track is Dallas County's felony mental health specialty court. SET
          diverts felony defendants with serious mental illness from traditional prosecution to a
          treatment-based disposition. It operates under the criminal district court with mental
          health jurisdiction and is funded in part through the Texas OCA Mental Health Courts Program.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> Program structure, eligibility criteria,
          track options, and referral procedures must be confirmed with the Dallas County Mental Health Court
          coordinator. SET program details have evolved over time and may differ from this summary.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Program Overview</Title2>
        <div className={styles.twoCol}>
          <div className={styles.criteriaCard}>
            <div className={styles.criteriaTitle}>
              <CheckmarkCircleRegular style={{ color: tokens.colorPaletteGreenForeground1 }} />
              Eligibility Criteria
            </div>
            {ELIGIBILITY.map((e) => (
              <div key={e} className={styles.checkItem}>
                <CheckmarkCircleRegular className={styles.checkIcon} />
                <Body1>{e}</Body1>
              </div>
            ))}
          </div>
          <div className={styles.criteriaCard}>
            <div className={styles.criteriaTitle}>
              <DismissCircleRegular style={{ color: tokens.colorPaletteRedForeground1 }} />
              Common Exclusions
            </div>
            {EXCLUSIONS.map((e) => (
              <div key={e} className={styles.checkItem}>
                <DismissCircleRegular className={styles.xIcon} />
                <Body1>{e}</Body1>
              </div>
            ))}
            <MessageBar intent="info" style={{ marginTop: tokens.spacingVerticalS }}>
              <MessageBarBody>
                Exclusion criteria are case-specific and subject to prosecutorial discretion. Confirm
                with the DA Mental Health Division.
              </MessageBarBody>
            </MessageBar>
          </div>
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>SET Program Tracks</Title2>
        <div className={styles.trackGrid}>
          {TRACKS.map((t) => (
            <Card key={t.name} className={styles.trackCard}>
              <CardHeader
                image={<ScalesRegular />}
                header={<Body1Strong>{t.name}</Body1Strong>}
              />
              <div className={styles.trackBody}>
                <Body1>{t.desc}</Body1>
                <Body1 style={{ color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 }}>
                  {t.notes}
                </Body1>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Divider />

      <div>
        <Title2 className={styles.sectionTitle}>SET Referral Process</Title2>
        <Body1 style={{ marginBottom: tokens.spacingVerticalM }}>
          Defense counsel drives the SET referral. The following steps reflect the typical process — confirm current
          procedures with the Dallas County Mental Health Court coordinator.
        </Body1>
        <div className={styles.stepList}>
          {REFERRAL_STEPS.map((step) => (
            <div key={step.n} className={styles.step}>
              <div className={styles.stepNumber}>{step.n}</div>
              <div className={styles.stepContent}>
                <Body1Strong>{step.title}</Body1Strong>
                <Body1>{step.body}</Body1>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="phone-script">
          <AccordionHeader icon={<PhoneRegular />}>
            Phone Script: Calling the Dallas County Mental Health Court
          </AccordionHeader>
          <AccordionPanel>
            <div className={styles.phoneScript}>{`"Good morning/afternoon. This is [your name], an attorney calling about a client who may be eligible for the SET program.

My client is [name — use with care; consider whether to share on first call], charged with [offense], currently [detained/on bond] in Dallas County.

I'm calling to ask about the SET referral process — specifically:
  1. Is SET accepting new referrals at this time?
  2. What documentation is required for a referral?
  3. Who at the DA's office should I contact about consent?
  4. What is the current docket schedule?

The cause number is [if known].

Can you tell me who to speak with or send me the referral packet?"`}</div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="legal-authority">
          <AccordionHeader icon={<DocumentTextRegular />}>
            Legal Authority for Mental Health Specialty Courts
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Tex. Gov. Code Ch. 125</Body1Strong> — Authorizes specialty courts, including
                mental health courts, in Texas. Establishes program requirements, judicial oversight,
                and OCA reporting for certified specialty courts.
              </Body1>
              <Body1>
                <Body1Strong>Tex. Code Crim. Proc. Art. 17.032</Body1Strong> — Mental health release on
                personal bond. Creates a presumption of release on personal bond for defendants with
                mental illness charged with a nonviolent misdemeanor, subject to mental health treatment conditions.
              </Body1>
              <Body1>
                <Body1Strong>Texas OCA Mental Health Courts Program</Body1Strong> — OCA certifies and
                provides grant funding for mental health courts including Dallas SET. See{" "}
                txcourts.gov for the OCA mental health courts directory.
              </Body1>
              <Body1>
                <Body1Strong>DRAFT NOTE:</Body1Strong> Citations and program descriptions must be
                verified against current Texas statutes and Dallas County local rules.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="ethics">
          <AccordionHeader icon={<PersonRegular />}>
            Ethical Considerations: Client-Centered Advocacy in SET
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <MessageBar intent="info">
                <MessageBarBody>
                  <Body1Strong>Your client's wishes govern.</Body1Strong> SET participation is voluntary.
                  A client with mental illness retains decision-making authority unless adjudicated
                  incompetent. Do not equate mental illness with incapacity to make legal decisions.
                </MessageBarBody>
              </MessageBar>
              <Body1>
                <Body1Strong>Consent to Participate:</Body1Strong> Clients must voluntarily consent
                to SET. Explain the program requirements, supervision conditions, and consequences
                of non-compliance before the client agrees. Confirm consent at each significant
                decision point.
              </Body1>
              <Body1>
                <Body1Strong>Non-Compliance Consequences:</Body1Strong> SET non-compliance can result
                in return to traditional prosecution or probation revocation. Advise clients of these
                consequences before enrollment.
              </Body1>
              <Body1>
                <Body1Strong>Client Identification of Needs:</Body1Strong> SET is not a one-size-fits-all
                solution. Assess whether SET genuinely serves the client's interests or whether
                traditional disposition, deferred adjudication, or another alternative better serves them.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

