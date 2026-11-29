import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Body1,
  MessageBar,
  MessageBarBody,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import { Link } from "react-router-dom"

const assessmentPathways = [
  {
    pathway: "Art. 16.22 Magistrate Inquiry",
    trigger: "Magistrate has reason to believe defendant has MH or IDD",
    who: "Magistrate at magistration (within 72 hours of arrest)",
    output: "Report to court; referral to county LMHA or mental health authority",
    authority: "Art. 16.22 CCP",
    notes: "Triggered by arrest records, officer report, visible symptoms, or family notification. Does not automatically result in competency proceedings.",
  },
  {
    pathway: "Art. 46B Competency Examination",
    trigger: "Bona fide doubt about defendant's ability to consult counsel or understand proceedings",
    who: "Court-appointed expert (psychiatrist or licensed psychologist)",
    output: "Written report on competency and, if relevant, sanity; must address functional criteria",
    authority: "Art. 46B.021 CCP",
    notes: "Report due 30 days after appointment. Either party may request independent examination.",
  },
  {
    pathway: "Art. 46C Sanity Examination",
    trigger: "Defendant gives notice of intent to raise insanity defense",
    who: "Court-appointed expert; parties may retain own experts",
    output: "Expert report on mental state at time of offense",
    authority: "Art. 46C.101 CCP",
    notes: "Must be coordinated with defense expert. Report addresses cognition at time of offense, not current functioning.",
  },
  {
    pathway: "CIT / Law Enforcement Pre-Arrest Screening",
    trigger: "Contact during mental health crisis or apparent psychiatric emergency",
    who: "Crisis Intervention Team officer or co-responder",
    output: "Transport to crisis center, hospital, or voluntary diversion instead of arrest",
    authority: "Art. 16.22 CCP; local policy",
    notes: "Pre-arrest diversion. No formal legal assessment; law enforcement screening only.",
  },
  {
    pathway: "LMHA / County Authority Assessment",
    trigger: "Referral from court, pretrial services, jail, or defense counsel",
    who: "Local Mental Health Authority (Metrocare in Dallas; Harris Center in Harris County)",
    output: "Diagnosis, treatment recommendations, bond condition input, community service plan",
    authority: "HSC Ch. 534; local LMHA policy",
    notes: "Report may be shared with court and parties — counsel should review confidentiality implications before authorizing disclosure.",
  },
]

const instrumentsUsed = [
  { name: "MMSE / MOCA", purpose: "Cognitive screening — orientation, memory, executive function" },
  { name: "BPRS", purpose: "Brief Psychiatric Rating Scale — symptom severity" },
  { name: "MacCAT-CA", purpose: "MacArthur Competence Assessment Tool — Criminal Adjudication" },
  { name: "ECST-R", purpose: "Evaluation of Competency to Stand Trial — Revised" },
  { name: "R-CRAS", purpose: "Rogers Criminal Responsibility Assessment Scales (insanity)" },
  { name: "MMPI-2-RF", purpose: "Minnesota Multiphasic Personality Inventory — symptom validity and response style" },
  { name: "PAI", purpose: "Personality Assessment Inventory — broad psychopathology screen" },
  { name: "TOMM", purpose: "Test of Memory Malingering — effort / validity indicator" },
]

const defenseRoles = [
  "Review Art. 16.22 report as soon as filed — it triggers court reporting and may affect bond",
  "If the report suggests MH issues, evaluate whether to request formal competency evaluation",
  "Request independent competency or sanity evaluation if court-appointed expert's conclusions are unfavorable",
  "Review the expert's CV and methodology — challenges to qualifications and test selection are available",
  "Ensure expert had access to full criminal history, medical records, and collateral contacts",
  "Interview family, treatment providers, and jail staff for collateral history to supplement expert opinion",
  "Object to examination if procedures violated Art. 46B rights (presence of counsel, advisement of rights)",
  "If client is malingering: consult expert on response validity testing — do not advise malingering",
  "Consider requesting a Daubert/Kelly hearing on novel or contested expert methodologies",
]

export default function CriminalAssessmentPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>Criminal Assessment</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 16.22 | Art. 46B.021 CCP</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Criminal Mental Health Assessment</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Criminal mental health assessments occur at multiple stages of a case — from initial magistration under
        Art. 16.22 through formal competency and sanity evaluations under Art. 46B and 46C. Each has distinct
        legal authority, timing, purpose, and evidentiary consequences. Defense counsel should understand all
        applicable assessment pathways before a client is examined.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Assessment procedures and expert qualifications
          requirements vary. Confirm current Art. 16.22 and Art. 46B requirements with current Texas criminal
          defense resources before professional reliance.
        </MessageBarBody>
      </MessageBar>

      {/* Assessment pathways */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Assessment Pathways</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32, maxWidth: 780 }}>
        {assessmentPathways.map((ap) => (
          <div
            key={ap.pathway}
            style={{
              padding: "16px 18px",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{ap.pathway}</div>
              <Badge appearance="outline" size="small">{ap.authority}</Badge>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "4px 12px", fontSize: 13 }}>
              <span style={{ fontWeight: 600 }}>Trigger:</span><span>{ap.trigger}</span>
              <span style={{ fontWeight: 600 }}>Who:</span><span>{ap.who}</span>
              <span style={{ fontWeight: 600 }}>Output:</span><span>{ap.output}</span>
            </div>
            {ap.notes && (
              <div style={{
                marginTop: 10,
                padding: "8px 12px",
                background: tokens.colorNeutralBackground3,
                borderRadius: 6,
                fontSize: 12,
                color: tokens.colorNeutralForeground3,
                fontStyle: "italic",
              }}>
                {ap.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Common instruments */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Common Forensic Assessment Instruments</Subtitle1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 10, maxWidth: 760, fontSize: 13 }}>
        These instruments are commonly used in Texas criminal forensic evaluations. This is an overview only —
        instrument selection is a clinical decision; defense counsel should evaluate whether the expert used
        appropriate tools for the specific evaluation purpose.
      </Body1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10, marginBottom: 32 }}>
        {instrumentsUsed.map((inst) => (
          <div
            key={inst.name}
            style={{
              padding: "10px 14px",
              background: tokens.colorNeutralBackground2,
              borderRadius: 6,
              display: "flex",
              gap: 10,
            }}
          >
            <div style={{
              fontFamily: "monospace",
              fontWeight: 700,
              fontSize: 12,
              color: tokens.colorBrandForeground1,
              minWidth: 80,
              paddingTop: 2,
            }}>
              {inst.name}
            </div>
            <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground1 }}>{inst.purpose}</Body1>
          </div>
        ))}
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="defense-role">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Defense Counsel Role in Assessments</span>
          </AccordionHeader>
          <AccordionPanel>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              {defenseRoles.map((r, i) => (
                <li key={i} style={{ marginBottom: 4 }}><Body1>{r}</Body1></li>
              ))}
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="confid">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Confidentiality of Assessment Results</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Art. 46B court-appointed expert reports are provided to the court and both parties.
              Defense-retained expert reports may remain confidential unless the defense chooses to
              introduce them. Key considerations:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>An unfavorable defense-retained expert report generally does not need to be disclosed</li>
              <li>If the defense asserts the insanity defense, the court-appointed expert's report goes to both parties</li>
              <li>Art. 16.22 magistrate reports go to the court — defense counsel should request a copy promptly</li>
              <li>LMHA assessment reports may be shared with the court if counsel authorizes; consider the implications before consenting</li>
              <li>Statements made to court-appointed competency or sanity experts may not be used as evidence of guilt (Art. 46B.007 CCP) — advise clients of this limit before the exam</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="malingering">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Malingering — What Counsel Should Know</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Experts may administer validity and effort tests (TOMM, SIMS, MMPI validity scales) to assess
              whether a defendant is exaggerating or feigning symptoms. Courts and juries are skeptical of
              findings that coincide with legal benefit. Defense counsel should:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Never advise a client to exaggerate symptoms — it is unethical and can destroy credibility</li>
              <li>Understand that many genuinely ill defendants perform poorly on effort tests due to genuine cognitive deficits</li>
              <li>Consult an independent expert if the state's expert flags malingering — the conclusion may be challengeable</li>
              <li>Review the specific validity indicators used and their published false-positive rates for the defendant's population</li>
              <li>Consider requesting a Daubert/Kelly hearing if the expert's malingering opinion relies on novel or contested methodology</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
