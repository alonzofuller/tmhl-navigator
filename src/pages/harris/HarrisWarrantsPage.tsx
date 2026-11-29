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
  CheckmarkCircleRegular,
  InfoRegular,
  ScalesRegular,
  PersonRegular,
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
  checklistBox: {
    background: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  checkItem: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "flex-start",
  },
  checkIcon: { color: tokens.colorPaletteGreenForeground1, marginTop: "2px", flexShrink: 0 },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: tokens.spacingVerticalM,
    "@media (max-width: 600px)": { gridTemplateColumns: "1fr" },
  },
  comparisonBox: {
    background: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  comparisonTitle: {
    fontWeight: tokens.fontWeightSemibold,
    marginBottom: tokens.spacingVerticalXS,
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "center",
  },
  sectionTitle: { marginBottom: tokens.spacingVerticalS },
  phoneScript: {
    background: tokens.colorNeutralBackground3,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    fontFamily: "monospace",
    fontSize: tokens.fontSizeBase200,
    whiteSpace: "pre-wrap",
  },
})

const WARRANT_STEPS = [
  {
    n: "1",
    title: "File Application for Emergency Detention Warrant",
    body: "File an application for an emergency detention warrant with Harris County Probate Court No. 3. The application must state: (1) the applicant's belief that the person has mental illness; (2) that the person is likely to cause serious harm, or is suffering severe mental deterioration that will continue/worsen without treatment; and (3) the evidence for these beliefs. Authority: § 573.011.",
    authority: "§ 573.011",
  },
  {
    n: "2",
    title: "Judicial Review and Warrant Issuance",
    body: "A judge or magistrate reviews the application. If the application shows reasonable cause, the judge issues the warrant (§ 573.012). Emergency warrants may be issued outside business hours — confirm after-hours procedures with Probate Court No. 3.",
    authority: "§ 573.012",
  },
  {
    n: "3",
    title: "Constable Service of Warrant",
    body: "The warrant is served by the constable of the precinct where the proposed patient is located. Harris County has 8 constable precincts — the correct precinct is determined by the address. The Probate Court No. 3 clerk can confirm the appropriate precinct. The constable transports the proposed patient to HCPC.",
    authority: "§ 573.012(d)",
  },
  {
    n: "4",
    title: "Delivery to HCPC",
    body: "The constable delivers the proposed patient and the warrant to HCPC (or another appropriate facility). The facility must accept the patient and begin the examination process. HCPC is the primary receiving facility in Harris County for warrant-based detentions.",
    authority: "§ 573.013",
  },
  {
    n: "5",
    title: "Physician Examination (12 Hours)",
    body: "Within 12 hours of delivery, a physician examines the proposed patient. The physician determines whether inpatient care is necessary. If not necessary, the facility must release the patient (§ 573.021).",
    authority: "§ 573.021",
  },
  {
    n: "6",
    title: "48-Hour Detention Limit",
    body: "Emergency detention without further court order may not exceed 48 hours from the time of the warrant apprehension. If the facility determines inpatient commitment is warranted, a Ch. 574 application must be filed in Probate Court No. 3 before the 48-hour limit expires.",
    authority: "§ 573.022",
  },
]

const WARRANT_CHECKLIST = [
  "Applicant's name, address, and relationship to proposed patient",
  "Name and address of proposed patient",
  "Statement that applicant believes proposed patient has mental illness",
  "Description of specific acts/omissions/statements that form the basis of the belief",
  "Statement that the proposed patient is likely to: (a) cause serious harm to self or others, OR (b) is suffering severe and abnormal mental, emotional, or physical distress that is deteriorating and cannot make a rational decision regarding treatment",
  "Any information known about prior mental health history or treatment",
  "Physician certificate (if available — not required for emergency warrant application)",
  "Applicant signature",
  "Notarization (confirm current Harris County requirement with the clerk)",
]

const OPC_STEPS = [
  {
    n: "1",
    title: "Court Issues Order of Protective Custody (OPC)",
    body: "Probate Court No. 3 may issue an OPC on its own motion or on application before or during a Ch. 574 commitment hearing. An OPC authorizes law enforcement to apprehend and transport the proposed patient to a mental health facility. Standard: probable cause to believe the proposed patient has mental illness and poses a danger.",
    authority: "§ 574.021",
  },
  {
    n: "2",
    title: "Delivery to Facility",
    body: "The proposed patient is delivered to HCPC or another appropriate facility. The same 48-hour and examination requirements as an emergency detention apply.",
    authority: "§ 574.023",
  },
  {
    n: "3",
    title: "Probable Cause Hearing (72 Hours)",
    body: "A probable cause hearing must be held within 72 hours of the OPC-based detention. The court determines whether probable cause exists for continued detention pending the final hearing.",
    authority: "§ 574.025",
  },
]

export default function HarrisWarrantsPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">Warrant & OPC</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Harris County Warrant & OPC Packet</Title1>
        <Body1>
          Harris County emergency detention warrants are filed with Probate Court No. 3 and
          served by Harris County constables. The Order of Protective Custody (OPC) is a
          court-initiated alternative. HCPC is the primary receiving facility for both. This page
          covers the warrant application process, required documents, constable service, and the
          OPC pathway.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> Harris County warrant application
          requirements, forms, and procedures must be confirmed with Probate Court No. 3 and the
          County Attorney's Office before professional reliance.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Emergency Detention Warrant (§ 573.011–.022)</Title2>
        <div className={styles.stepList}>
          {WARRANT_STEPS.map((s) => (
            <div key={s.n} className={styles.step}>
              <div className={styles.stepNumber}>{s.n}</div>
              <div className={styles.stepContent}>
                <Body1Strong>{s.title}</Body1Strong>
                <Body1>{s.body}</Body1>
                <Badge appearance="tint" size="small">{s.authority}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Warrant Application Checklist</Title2>
        <Body1 style={{ marginBottom: tokens.spacingVerticalS }}>
          The following items are typically required for an emergency detention warrant application in
          Harris County Probate Court No. 3. Confirm current requirements with the clerk — forms
          and requirements may change.
        </Body1>
        <div className={styles.checklistBox}>
          {WARRANT_CHECKLIST.map((item) => (
            <div key={item} className={styles.checkItem}>
              <CheckmarkCircleRegular className={styles.checkIcon} />
              <Body1>{item}</Body1>
            </div>
          ))}
        </div>
        <MessageBar intent="info" style={{ marginTop: tokens.spacingVerticalS }}>
          <MessageBarBody>
            <Body1Strong>Official Forms:</Body1Strong> Harris County Probate Court No. 3 uses
            Texas-standard forms for emergency detention warrants and Ch. 574 applications. Contact
            the clerk at (713) 274-8574 (unverified) to confirm current form requirements and obtain
            the official packet. Do not use forms from other counties without confirming acceptability.
          </MessageBarBody>
        </MessageBar>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Emergency Warrant vs. OPC: Harris County Comparison</Title2>
        <div className={styles.twoCol}>
          <div className={styles.comparisonBox}>
            <div className={styles.comparisonTitle}>
              <DocumentTextRegular />
              Emergency Detention Warrant (§ 573.011)
            </div>
            <Body1><strong>Who applies:</strong> Any adult (family member, peace officer, LMHA, physician, or attorney)</Body1>
            <Body1><strong>Standard:</strong> Reasonable cause to believe person has MI and poses danger or is severely deteriorating</Body1>
            <Body1><strong>Issued by:</strong> Judge or magistrate (Probate Court No. 3 or any magistrate)</Body1>
            <Body1><strong>Served by:</strong> Constable of applicable precinct</Body1>
            <Body1><strong>Limit:</strong> 48 hours without further court order</Body1>
          </div>
          <div className={styles.comparisonBox}>
            <div className={styles.comparisonTitle}>
              <ScalesRegular />
              Order of Protective Custody (§ 574.021)
            </div>
            <Body1><strong>Who applies:</strong> Court on own motion or applicant in pending Ch. 574 proceeding</Body1>
            <Body1><strong>Standard:</strong> Probable cause to believe person has MI and poses danger</Body1>
            <Body1><strong>Issued by:</strong> Probate Court No. 3 (must be pending Ch. 574 proceeding)</Body1>
            <Body1><strong>Served by:</strong> Peace officer (law enforcement, constable)</Body1>
            <Body1><strong>Limit:</strong> Until probable cause hearing (must be held within 72 hours)</Body1>
          </div>
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>OPC Process in Harris County</Title2>
        <div className={styles.stepList}>
          {OPC_STEPS.map((s) => (
            <div key={s.n} className={styles.step}>
              <div className={styles.stepNumber}>{s.n}</div>
              <div className={styles.stepContent}>
                <Body1Strong>{s.title}</Body1Strong>
                <Body1>{s.body}</Body1>
                <Badge appearance="tint" size="small">{s.authority}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="constable-tips">
          <AccordionHeader icon={<PersonRegular />}>
            Harris County Constable Precinct Guide
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                Harris County has 8 constable precincts. The warrant is served by the constable
                of the precinct where the proposed patient is currently located — not where they
                live or where the applicant lives.
              </Body1>
              <Body1>
                <Body1Strong>To determine the correct precinct:</Body1Strong> The Probate Court No. 3
                clerk can advise on the appropriate constable precinct for the address. The Harris County
                Precinct Finder tool on the Harris County website can also identify precincts by address.
              </Body1>
              <Body1>
                <Body1Strong>After-Hours Service:</Body1Strong> Confirm with Probate Court No. 3
                whether emergency warrants can be issued and served after hours and on weekends, and
                the process for doing so. Procedures for after-hours warrants vary.
              </Body1>
              <Body1>
                <Body1Strong>DRAFT NOTE:</Body1Strong> Constable precinct contact numbers and
                addresses must be verified with official Harris County sources. See the{" "}
                <a href="https://www.harriscountytx.gov/government/constables" target="_blank" rel="noopener noreferrer" style={{ color: "var(--tmhl-gold)" }}>
                  Harris County Constable offices website
                </a>.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="attorney-warrant">
          <AccordionHeader icon={<InfoRegular />}>
            Attorney Response to a Warrant-Based Detention
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                When notified that a client has been apprehended under a Ch. 573 warrant:
              </Body1>
              {[
                "Identify the facility — confirm client is at HCPC (most likely in Harris County) or another facility.",
                "Determine the time of apprehension — the 48-hour clock started then, not at facility admission.",
                "Assert § 574.003(c) attorney access rights — call HCPC legal department or patient advocate.",
                "Obtain the warrant application from Probate Court No. 3 to review the basis for detention.",
                "Determine whether a Ch. 574 application has been filed — if not and 48 hours is approaching, contact the County Attorney.",
                "Confirm whether a Ch. 574 application has been filed and obtain the cause number and hearing dates.",
                "Appear at the probable cause hearing (if detention continues under a Ch. 574 OPC after the initial 48 hours).",
              ].map((tip, i) => (
                <div key={i} className={styles.checkItem}>
                  <CheckmarkCircleRegular className={styles.checkIcon} />
                  <Body1>{tip}</Body1>
                </div>
              ))}
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

