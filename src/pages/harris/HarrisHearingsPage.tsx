import React from "react"
import {
  makeStyles,
  tokens,
  Title1,
  Title2,
  Body1,
  Body1Strong,
  MessageBar,
  MessageBarBody,
  TabList,
  Tab,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  CheckmarkCircleRegular,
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
  timelineBox: {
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
  sectionTitle: { marginBottom: tokens.spacingVerticalS },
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
})

type TabValue = "pc-hearing" | "final-hearing" | "medication" | "extended"

const PC_HEARING_PREP = [
  "Confirm hearing time and location with Probate Court No. 3 clerk",
  "Obtain and review the warrant application or Ch. 574 application",
  "Review the physician certificate(s) for sufficiency — 30-day examination requirement",
  "Speak with client before the hearing — confirm wishes, assess capacity",
  "Assess whether the emergency detention criteria are met on the facts",
  "If client cannot attend hearing, determine basis and assess rights impact",
  "Prepare cross-examination of testifying physician on the § 574.025 PC standard",
  "Identify grounds for release — does the evidence support the PC standard?",
  "If PC is found, confirm next hearing date for final hearing (within 14 days unless extended)",
]

const FINAL_HEARING_PREP = [
  "Review all physician certificates for facial sufficiency and timeliness",
  "Interview client and confirm representation and wishes (jury demand?)",
  "Obtain and review all facility records (admission papers, treatment plan, medication records)",
  "Research the treating physician's qualifications and prepare cross-examination",
  "Prepare client testimony or assess whether client will testify",
  "Consider expert witness — independent psychiatric evaluation under § 574.031(d)",
  "Review proposed treatment plan and conditions of commitment",
  "Confirm outpatient commitment (OPC) alternative viability with Harris Center",
  "Prepare motion to dismiss or for less restrictive alternative",
  "File jury demand timely if client requests jury trial",
]

const MED_HEARING_PREP = [
  "Review the medication order application — confirm procedural requirements are met",
  "Obtain independent medical evaluation if client disputes capacity or treatment recommendation",
  "Confirm client's wishes regarding medication — their position governs",
  "Review the specific medications proposed and their documented risks/benefits",
  "Research the § 574.106 standard: (1) lacks capacity; (2) medication in best interest; (3) benefits outweigh risks",
  "Consider whether less intrusive treatment alternatives have been exhausted",
  "Prepare cross-examination of the treating physician on capacity and treatment options",
]

const TIMELINE_EVENTS = [
  { time: "Hour 0", event: "Ch. 573 apprehension or OPC issuance — detention begins" },
  { time: "Hour 12", event: "HCPC physician examination required" },
  { time: "Hour 48", event: "Ch. 573 / OPC detention limit — Ch. 574 application must be filed" },
  { time: "Hour 72", event: "Probable cause hearing deadline (from time of detention under OPC or § 573 warrant)" },
  { time: "Day 14", event: "Final commitment hearing deadline (from application filing)" },
  { time: "Day 30", event: "Extended final hearing deadline (with good cause extension)" },
  { time: "Day 90", event: "Initial commitment order expires — renewal required" },
  { time: "Day 365", event: "Extended services order (1st renewal) expires — further renewal required" },
]

export default function HarrisHearingsPage() {
  const styles = useStyles()
  const [tab, setTab] = useState<TabValue>("pc-hearing")

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">Hearings & Docket</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Harris County Hearings & Docket</Title1>
        <Body1>
          All Ch. 574 civil commitment hearings in Harris County are held in Probate Court No. 3.
          This page covers the probable cause hearing, final commitment hearing, involuntary medication
          proceedings, and extended services hearings — with hearing preparation checklists for each.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>DRAFT — Verification Required.</Body1Strong> Harris County Probate Court No. 3
          hearing procedures, docket schedules, and local rules must be confirmed with the clerk before
          appearing. This content is based on statewide Texas law applied to Harris County — local
          practice variations must be verified.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Ch. 574 Statutory Timeline</Title2>
        <div className={styles.timelineBox}>
          {TIMELINE_EVENTS.map((e) => (
            <React.Fragment key={e.time}>
              <div className={styles.timeLabel}>{e.time}</div>
              <Body1>{e.event}</Body1>
            </React.Fragment>
          ))}
        </div>
        <MessageBar intent="info" style={{ marginTop: tokens.spacingVerticalS }}>
          <MessageBarBody>
            <Body1Strong>Deadlines run from specific triggers.</Body1Strong> The 72-hour PC hearing
            deadline runs from the time of OPC-based detention, not from application filing.
            Independently verify all deadline calculations. Never treat this chart as an authoritative
            deadline calculator.
          </MessageBarBody>
        </MessageBar>
      </div>

      <TabList
        selectedValue={tab}
        onTabSelect={(_, data) => setTab(data.value as TabValue)}
      >
        <Tab value="pc-hearing">Probable Cause Hearing</Tab>
        <Tab value="final-hearing">Final Commitment Hearing</Tab>
        <Tab value="medication">Medication Proceedings</Tab>
        <Tab value="extended">Extended Services</Tab>
      </TabList>

      {tab === "pc-hearing" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Probable Cause Hearing</Title2>
          <div>
            <Body1Strong>Trigger:</Body1Strong> <Body1>Must be held within 72 hours of detention under an OPC (§ 574.025). If the proposed patient was admitted voluntarily or is not detained, there is no mandatory PC hearing timeline — but the court may still hold a hearing.</Body1>
          </div>
          <div>
            <Body1Strong>Standard:</Body1Strong> <Body1>Probable cause to believe the proposed patient has mental illness and meets the criteria in § 574.034 (clear and convincing standard applies at the final hearing, not the PC hearing).</Body1>
          </div>
          <div>
            <Body1Strong>Outcomes:</Body1Strong> <Body1>Court finds PC and orders temporary inpatient services pending final hearing, OR dismisses the application and orders patient released.</Body1>
          </div>
          <div>
            <Body1Strong>Counsel Rights:</Body1Strong> <Body1>Patient has the right to counsel. The Public Defender or retained attorney must be notified before the hearing. The patient may waive the right to attend the hearing in certain circumstances — this must be knowing and voluntary.</Body1>
          </div>
          <Title2 className={styles.sectionTitle} style={{ marginTop: tokens.spacingVerticalM }}>PC Hearing Preparation Checklist</Title2>
          <div className={styles.checklistBox}>
            {PC_HEARING_PREP.map((item) => (
              <div key={item} className={styles.checkItem}>
                <CheckmarkCircleRegular className={styles.checkIcon} />
                <Body1>{item}</Body1>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "final-hearing" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Final Commitment Hearing</Title2>
          <div>
            <Body1Strong>Trigger:</Body1Strong> <Body1>Within 14 days of the application (extendable to 30 days with good cause shown by the court on its own motion or on party motion — § 574.031).</Body1>
          </div>
          <div>
            <Body1Strong>Standard:</Body1Strong> <Body1>Clear and convincing evidence that the proposed patient has mental illness AND meets one of: (1) is likely to cause serious harm; (2) will continue to suffer severe mental deterioration without treatment; or (3) is unable to make a rational decision about treatment (§ 574.034).</Body1>
          </div>
          <div>
            <Body1Strong>Certificates Required:</Body1Strong> <Body1>Two physician certificates required for a final inpatient commitment order (§ 574.012). The physicians must have personally examined the proposed patient within 30 days.</Body1>
          </div>
          <div>
            <Body1Strong>Jury Right:</Body1Strong> <Body1>The proposed patient may request a jury trial (§ 574.031(b)). Demand must be filed timely — confirm deadline with the Probate Court No. 3 clerk.</Body1>
          </div>
          <div>
            <Body1Strong>Less Restrictive Alternative:</Body1Strong> <Body1>The court may order outpatient commitment (OPC) under §§ 574.0345–574.036 as a less restrictive alternative to inpatient commitment. Coordinate with the Harris Center (LMHA) for OPC viability.</Body1>
          </div>
          <Title2 className={styles.sectionTitle} style={{ marginTop: tokens.spacingVerticalM }}>Final Hearing Preparation Checklist</Title2>
          <div className={styles.checklistBox}>
            {FINAL_HEARING_PREP.map((item) => (
              <div key={item} className={styles.checkItem}>
                <CheckmarkCircleRegular className={styles.checkIcon} />
                <Body1>{item}</Body1>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "medication" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Involuntary Medication Proceedings (§§ 574.104–574.106)</Title2>
          <Body1>
            A treating facility may apply for a court order authorizing involuntary medication when
            a patient lacks capacity to consent and medication is clinically appropriate. The
            application is filed in Probate Court No. 3 and may run concurrently with or separately
            from the commitment proceeding.
          </Body1>
          <div>
            <Body1Strong>Standard:</Body1Strong> <Body1>Clear and convincing evidence that: (1) the patient lacks capacity to make a medication decision; (2) the proposed medication is in the patient's best interest; and (3) the benefits outweigh the risks (§ 574.106(a)).</Body1>
          </div>
          <div>
            <Body1Strong>Patient Rights:</Body1Strong> <Body1>The patient is entitled to counsel. The patient may request an independent medical examination. The court must appoint an attorney ad litem if the patient is not represented.</Body1>
          </div>
          <div>
            <Body1Strong>Duration:</Body1Strong> <Body1>The medication order remains in effect until it is modified or the underlying commitment order expires. It may be extended with the commitment renewal.</Body1>
          </div>
          <Title2 className={styles.sectionTitle} style={{ marginTop: tokens.spacingVerticalM }}>Medication Hearing Preparation Checklist</Title2>
          <div className={styles.checklistBox}>
            {MED_HEARING_PREP.map((item) => (
              <div key={item} className={styles.checkItem}>
                <CheckmarkCircleRegular className={styles.checkIcon} />
                <Body1>{item}</Body1>
              </div>
            ))}
          </div>
          <MessageBar intent="info">
            <MessageBarBody>
              See also the <Link to="/civil/medication">Involuntary Medication page</Link> for the
              full statewide two-step §§ 574.104–574.106 framework.
            </MessageBarBody>
          </MessageBar>
        </div>
      )}

      {tab === "extended" && (
        <div className={styles.tabContent}>
          <Title2 className={styles.sectionTitle}>Extended Services Hearings (§§ 574.035–574.036)</Title2>
          <Body1>
            When the initial 90-day commitment order is about to expire, the facility or the County
            Attorney may apply for extended services. The application must be filed before the
            current order expires.
          </Body1>
          <div>
            <Body1Strong>Inpatient Renewal (§ 574.035):</Body1Strong> <Body1>Application for continued inpatient commitment. Same clear and convincing standard as the initial final hearing. Renewal order may be for up to 12 months. Subsequent renewals require the same process.</Body1>
          </div>
          <div>
            <Body1Strong>Outpatient Renewal (§ 574.036):</Body1Strong> <Body1>Application for continued outpatient services (OPC renewal). May be filed instead of or in addition to inpatient renewal. Same standard. OPC renewal order may be for up to 12 months.</Body1>
          </div>
          <div>
            <Body1Strong>Patient Rights:</Body1Strong> <Body1>The patient has the same rights at the extended services hearing as at the initial final hearing — right to counsel, right to jury on request, right to attend.</Body1>
          </div>
          <MessageBar intent="warning">
            <MessageBarBody>
              <Body1Strong>Deadline Critical:</Body1Strong> The extended services application must be
              filed before the current commitment order expires. If the order expires before the
              application is filed, the patient must be released — a new application and hearing
              cycle must begin. Track commitment order expiration dates carefully.
            </MessageBarBody>
          </MessageBar>
        </div>
      )}
    </div>
  )
}

