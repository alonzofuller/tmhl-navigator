import {
  makeStyles,
  tokens,
  Title1,
  Title2,
  Body1,
  Body1Strong,
  MessageBar,
  MessageBarBody,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  DocumentTextRegular,
  PersonRegular,
  InfoRegular,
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
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginBottom: tokens.spacingVerticalS,
  },
  stepList: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
    paddingLeft: "0",
    listStyle: "none",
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
  timelineTable: {
    display: "grid",
    gridTemplateColumns: "auto 1fr",
    gap: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalL}`,
    alignItems: "start",
    background: tokens.colorNeutralBackground2,
    padding: tokens.spacingVerticalM,
    borderRadius: tokens.borderRadiusMedium,
  },
  timeLabel: {
    fontWeight: tokens.fontWeightSemibold,
    whiteSpace: "nowrap",
    color: "var(--tmhl-gold)",
    fontSize: tokens.fontSizeBase200,
    paddingTop: "2px",
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalS,
  },
})

const CH574_DALLAS_STEPS = [
  {
    n: "1",
    title: "File Application in Dallas County Probate Court",
    body: "File the Ch. 574 application in one of the two Dallas County Probate Courts. The clerk will confirm which court is accepting filings. Applications may be filed by: a qualified relative, the LMHA (Metrocare), a guardian or personal representative, the head of an inpatient mental health facility where the proposed patient is receiving treatment, or any other adult.",
    authority: "§ 574.001; § 574.002",
  },
  {
    n: "2",
    title: "Appointment of Counsel",
    body: "Upon filing, the court appoints counsel for the proposed patient under § 574.003(b) if the patient is not represented. The Dallas County Public Defender's Office typically handles these appointments. Retained counsel files a Notice of Representation; substitution of court-appointed counsel requires a motion.",
    authority: "§ 574.003",
  },
  {
    n: "3",
    title: "Medical Certificate(s) Filed",
    body: "An application for involuntary commitment must be supported by a certificate from a physician who examined the proposed patient within 30 days. For a final commitment order, two certificates are required.",
    authority: "§ 574.009; § 574.012",
  },
  {
    n: "4",
    title: "Probable Cause Hearing (72 Hours if Detained)",
    body: "If the proposed patient is detained pending the hearing, the court must hold a probable cause hearing within 72 hours. The court may order temporary inpatient mental health services or dismiss the application. In Dallas County, Parkland Behavioral Health is the typical detention facility.",
    authority: "§ 574.025",
  },
  {
    n: "5",
    title: "Final Commitment Hearing",
    body: "Within 14 days of the application (extendable to 30 days with good cause), the court holds the final hearing. The proposed patient is entitled to a jury on request. The standard of proof is clear and convincing evidence. Two physicians must testify or their certificates must be admitted.",
    authority: "§ 574.031; § 574.034",
  },
  {
    n: "6",
    title: "Order and Placement",
    body: "If the court orders inpatient services, the proposed patient is committed to a mental health facility for not more than 90 days (initial). In Dallas County, placement is typically at Parkland Behavioral Health or a state hospital as directed by NTBHA/Metrocare.",
    authority: "§ 574.034; § 574.035",
  },
]

const TIMELINE_EVENTS = [
  { time: "Hour 0", event: "Application filed; clerk assigns cause number; court appoints counsel" },
  { time: "Hour 12", event: "Physician examination required if patient detained under Ch. 573" },
  { time: "Hour 48", event: "Ch. 573 emergency detention limit — patient must be released or Ch. 574 application filed" },
  { time: "Hour 72", event: "Probable cause hearing deadline (if detained under Ch. 573 warrant or held pending application)" },
  { time: "Day 14", event: "Final hearing deadline (extendable to 30 days on good cause)" },
  { time: "Day 90", event: "Initial commitment order expires; renewal application required for continued inpatient services" },
]

export default function DallasProceduresPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Local Procedures</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Dallas County Local Procedures</Title1>
        <Body1>
          Dallas County–specific civil commitment procedure and practice notes. This page supplements
          the statewide Texas Ch. 574 procedures with Dallas-specific practice guidance. All content
          is a draft based on Texas law and must be verified against current local rules and practice.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Qualified Attorney Review Required.</Body1Strong> Dallas County local
          practice customs and administrative procedures must be verified with the clerk, local counsel,
          or the Dallas County Probate Courts directly. This is a draft summary. See also the{" "}
          <Link to="/civil">Civil Mental Health module</Link> for the complete statewide Ch. 574 framework.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Ch. 574 Commitment in Dallas County — Step by Step</Title2>
        <div className={styles.stepList}>
          {CH574_DALLAS_STEPS.map((step) => (
            <div key={step.n} className={styles.step}>
              <div className={styles.stepNumber}>{step.n}</div>
              <div className={styles.stepContent}>
                <Body1Strong>{step.title}</Body1Strong>
                <Body1>{step.body}</Body1>
                <Badge appearance="tint" size="small">{step.authority}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Dallas County Ch. 574 Statutory Timeline</Title2>
        <div className={styles.timelineTable}>
          {TIMELINE_EVENTS.map((e) => (
            <>
              <div key={e.time + "-label"} className={styles.timeLabel}>{e.time}</div>
              <div key={e.time + "-event"}><Body1>{e.event}</Body1></div>
            </>
          ))}
        </div>
        <MessageBar intent="info" style={{ marginTop: tokens.spacingVerticalS }}>
          <MessageBarBody>
            <Body1Strong>Deadlines run from specific statutory triggers</Body1Strong> — not all from
            filing date. The 72-hour probable cause hearing deadline runs from the time of detention,
            not application filing. Confirm trigger dates with the court clerk and independently verify
            deadline calculations with a Texas attorney.
          </MessageBarBody>
        </MessageBar>
      </div>

      <Accordion collapsible>
        <AccordionItem value="local-tips">
          <AccordionHeader icon={<InfoRegular />}>
            Dallas County Probate Court Practice Tips
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Which Probate Court:</Body1Strong> Dallas County has two Probate Courts
                (No. 1 and No. 2) that share the mental health docket. Contact the clerk's office at
                (214) 653-7099 or (214) 653-7073 to confirm assignment for a specific matter.
              </Body1>
              <Body1>
                <Body1Strong>Mental Health Clerk:</Body1Strong> The mental health clerk at the Dallas
                County Probate Courts maintains the Ch. 574 docket separately from general probate
                matters. When calling about a mental health case, identify yourself and state the
                purpose of the call; the clerk will route to the mental health docket staff.
              </Body1>
              <Body1>
                <Body1Strong>Certificates:</Body1Strong> Physician certificates must be on the
                court-approved form. Contact the clerk for the current form requirements.
                Certificates older than 30 days from examination are not timely under § 574.009.
              </Body1>
              <Body1>
                <Body1Strong>LMHA Role:</Body1Strong> Metrocare Services (the Dallas County LMHA)
                typically coordinates the application, medical certificate, and facility placement for
                publicly funded cases. For privately retained attorneys, Metrocare may still be a source
                for clinical information and referral coordination.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="retained-counsel">
          <AccordionHeader icon={<PersonRegular />}>
            Retained Counsel Entering an Existing Dallas County Commitment Case
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                If appointed counsel has already been assigned and you are retained as new counsel:
              </Body1>
              {[
                "Obtain the client's written consent to your representation and to the substitution of counsel.",
                "Contact the Dallas County Public Defender's Office to identify appointed counsel and coordinate the transition.",
                "File a Notice of Appearance or Motion to Substitute Counsel in the Probate Court.",
                "Request the case file from court-appointed counsel — you are entitled to it upon substitution.",
                "Review the pending hearing dates and physician certificates immediately — time deadlines continue to run.",
                "Contact Parkland Behavioral Health (or the facility where the client is detained) and assert access rights under § 574.003(c).",
              ].map((tip, i) => (
                <Body1 key={i}>{i + 1}. {tip}</Body1>
              ))}
              <Body1>
                See the <Link to="/attorney/representation">Attorney Representation Center</Link> for
                the complete retained counsel entry workflow with phone scripts and document checklist.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="records">
          <AccordionHeader icon={<DocumentTextRegular />}>
            Obtaining Records in Dallas County Commitment Cases
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Facility Records (Parkland):</Body1Strong> Contact Parkland's
                Health Information Management (HIM) department or the legal department. Use the
                § 574.003(c) access authorization for the client's attorney of record. Standard
                HIPAA exceptions also apply. See the <Link to="/attorney/hipaa">HIPAA & Confidentiality page</Link>.
              </Body1>
              <Body1>
                <Body1Strong>Court Records:</Body1Strong> Probate Court records including the
                application, medical certificates, and orders are court records. Request through
                the mental health clerk at the Probate Court.
              </Body1>
              <Body1>
                <Body1Strong>LMHA Records (Metrocare):</Body1Strong> Records held by Metrocare
                in its role as LMHA are subject to both HIPAA and the Texas mental health privacy
                rules under Ch. 611. A written authorization from the client is typically required.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

