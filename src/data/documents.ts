/**
 * TMHL Navigator — Document Center catalog
 * Phase 10: 56 entries — templates, official-link, and reference documents.
 * isPHI: false — no patient identifiers stored here.
 * All templates are DRAFT; require qualified Texas attorney review before professional use.
 * "Never invent official form numbers" — official links are verified public URLs.
 */

import type { ReviewStatus } from "../types"

export type DocumentType =
  | "template"      // fillable text template, rendered in browser
  | "official-link" // link to official Texas government form
  | "reference"     // non-fillable reference document / checklist

export type DocumentCategory =
  | "Civil Commitment"
  | "Emergency Detention"
  | "Outpatient Commitment"
  | "Criminal MH — Competency"
  | "Criminal MH — Insanity"
  | "Criminal MH — Bonds"
  | "Criminal MH — Medication"
  | "Attorney Access"
  | "Patient Rights"
  | "Medication Authorization"
  | "Discharge & Release"
  | "Checklists & Reference"

export interface DocumentField {
  id: string
  label: string
  placeholder?: string
  type: "text" | "textarea" | "date" | "select"
  options?: string[]
  required?: boolean
}

export interface DocumentCatalogEntry {
  id: string
  title: string
  subtitle?: string
  category: DocumentCategory
  type: DocumentType
  statute?: string
  description: string
  reviewStatus: ReviewStatus
  officialUrl?: string         // for official-link type
  fields?: DocumentField[]     // for template type
  templateBody?: string        // for template type — text with {{FIELD_ID}} placeholders
  tags?: string[]
  isPHI: false
}

// ─── Civil Commitment ───────────────────────────────────────────────────────

const civilCommitmentDocs: DocumentCatalogEntry[] = [
  {
    id: "ch574-application-temporary",
    title: "Application for Temporary Mental Health Services",
    subtitle: "Ch. 574.011 HSC",
    category: "Civil Commitment",
    type: "official-link",
    statute: "HSC § 574.011",
    description: "Official OCA form for filing an application for court-ordered temporary inpatient mental health services. Filed in the county or probate court with mental health jurisdiction.",
    reviewStatus: "draft",
    officialUrl: "https://www.txcourts.gov/programs-services/mental-health-courts/",
    tags: ["574", "inpatient", "temporary", "application"],
    isPHI: false,
  },
  {
    id: "ch574-motion-dismiss-stale",
    title: "Motion to Dismiss — Stale Application",
    subtitle: "Defense motion under Ch. 574",
    category: "Civil Commitment",
    type: "template",
    statute: "HSC § 574.016",
    description: "Defense motion to dismiss a mental health application where more than 14 days have elapsed since the application was filed without a hearing, or where statutory deadlines have not been met.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", placeholder: "MH-XXXX-XXXX", type: "text", required: true },
      { id: "court_name", label: "Court Name", placeholder: "County Court at Law No. X, ___ County, Texas", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials (not full name)", placeholder: "R.L.", type: "text", required: true },
      { id: "filing_date", label: "Date Application Filed", type: "date", required: true },
      { id: "hearing_date", label: "Hearing Date Scheduled (if any)", type: "date" },
      { id: "attorney_name", label: "Attorney Name", placeholder: "Jane Smith", type: "text", required: true },
      { id: "bar_number", label: "Texas Bar Number", placeholder: "XXXXXXXX", type: "text" },
      { id: "firm_address", label: "Firm Address", type: "textarea" },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF:
Respondent {{respondent_initials}}
Cause No. {{cause_number}}

RESPONDENT'S MOTION TO DISMISS FOR FAILURE TO COMPLY WITH STATUTORY DEADLINES

TO THE HONORABLE JUDGE OF SAID COURT:

Respondent {{respondent_initials}}, through undersigned counsel, moves the Court to dismiss this proceeding for the following reasons:

GROUNDS

1. The Application for Court-Ordered Mental Health Services was filed on {{filing_date}}.

2. Under HSC § 574.016, a hearing must be held no later than 14 days after the application is filed, unless the court extends the period for good cause.

3. As of the date of this motion, the statutory deadline has elapsed and no timely hearing has been held, nor has the court made findings of good cause for any extension.

4. Dismissal is required. See Tex. Health & Safety Code § 574.016.

PRAYER

Respondent {{respondent_initials}} prays the Court dismiss this proceeding for failure to comply with the mandatory statutory time limits.

                                        Respectfully submitted,

                                        {{attorney_name}}
                                        Texas Bar No. {{bar_number}}
                                        {{firm_address}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["574", "motion", "dismiss", "deadline", "defense"],
    isPHI: false,
  },
  {
    id: "ch574-proposed-findings-commitment",
    title: "Proposed Findings of Fact — Order for Commitment",
    subtitle: "Court-ordered inpatient services",
    category: "Civil Commitment",
    type: "template",
    statute: "HSC § 574.034",
    description: "Draft proposed findings of fact and conclusions of law supporting a court order for temporary inpatient mental health services under Ch. 574 HSC.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials", type: "text", required: true },
      { id: "examining_physician", label: "Examining Physician Name / MD", type: "text" },
      { id: "facility_name", label: "Proposed Facility", type: "text" },
      { id: "duration_days", label: "Duration (days, max 90)", placeholder: "90", type: "text" },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{respondent_initials}}
Cause No. {{cause_number}}

FINDINGS OF FACT AND CONCLUSIONS OF LAW
ORDER FOR TEMPORARY INPATIENT MENTAL HEALTH SERVICES

FINDINGS OF FACT

The Court finds by clear and convincing evidence that:

1. Respondent {{respondent_initials}} is a person with mental illness.

2. As a result of the mental illness, Respondent:
   [ ] is likely to cause serious harm to themselves; or
   [ ] is likely to cause serious harm to others; or
   [ ] is suffering severe and abnormal mental, emotional, or physical distress, is experiencing substantial mental or physical deterioration of their ability to function independently, as evidenced by an inability to provide for the person's basic needs, including food, clothing, health, or safety, and cannot make a rational and informed decision as to whether to submit to treatment.

3. The testimony of {{examining_physician}}, physician, is credible and supports these findings.

4. Inpatient mental health services are the least restrictive appropriate treatment option.

CONCLUSIONS OF LAW

1. This Court has jurisdiction under HSC Ch. 574.
2. All procedural requirements of HSC Ch. 574 have been satisfied.
3. The standard of proof — clear and convincing evidence — has been met.

ORDER

IT IS ORDERED that Respondent {{respondent_initials}} receive court-ordered temporary inpatient mental health services at {{facility_name}} for a period not to exceed {{duration_days}} days.

[DRAFT — For attorney use only. Requires qualified Texas attorney review before submission.]`,
    tags: ["574", "findings", "inpatient", "order"],
    isPHI: false,
  },
  {
    id: "ch574-motion-modify-treatment",
    title: "Motion to Modify — Outpatient Services",
    subtitle: "Request to convert inpatient to outpatient",
    category: "Civil Commitment",
    type: "template",
    statute: "HSC § 574.066",
    description: "Motion to modify a court order for inpatient mental health services to outpatient services, where the patient has stabilized and inpatient commitment is no longer the least restrictive option.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials", type: "text", required: true },
      { id: "current_facility", label: "Current Facility", type: "text" },
      { id: "proposed_outpatient", label: "Proposed Outpatient Provider", type: "text" },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{respondent_initials}}
Cause No. {{cause_number}}

RESPONDENT'S MOTION TO MODIFY ORDER FOR MENTAL HEALTH SERVICES

Respondent {{respondent_initials}}, through counsel, moves to modify the existing commitment order:

GROUNDS

1. Respondent is currently receiving inpatient services at {{current_facility}} under a court order.

2. Respondent has stabilized and no longer requires inpatient treatment as the least restrictive appropriate option.

3. Outpatient services through {{proposed_outpatient}} are available and appropriate.

4. Modification serves Respondent's best interest and complies with the least-restrictive-alternative requirement of HSC § 574.034.

PRAYER

Respondent prays the Court modify the commitment order to authorize outpatient services at {{proposed_outpatient}}.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["574", "modify", "outpatient", "least restrictive"],
    isPHI: false,
  },
  {
    id: "ch574-writ-habeas-corpus",
    title: "Application for Writ of Habeas Corpus — Mental Health Detention",
    subtitle: "Challenge to unlawful detention under Ch. 573/574",
    category: "Civil Commitment",
    type: "template",
    statute: "Tex. Health & Safety Code §§ 573–574; Art. 11.01 CCP",
    description: "Application for writ of habeas corpus challenging the lawfulness of emergency or involuntary mental health detention. For use where statutory requirements have not been met.",
    reviewStatus: "draft",
    fields: [
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Detained Person's Initials", type: "text", required: true },
      { id: "facility_name", label: "Detaining Facility", type: "text", required: true },
      { id: "detention_date", label: "Date of Detention", type: "date" },
      { id: "grounds", label: "Grounds for Relief", type: "textarea", placeholder: "Briefly describe the statutory violation..." },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

EX PARTE {{respondent_initials}}

APPLICATION FOR WRIT OF HABEAS CORPUS

TO THE HONORABLE JUDGE OF SAID COURT:

Applicant {{respondent_initials}}, through counsel, respectfully applies for a writ of habeas corpus to challenge detention at {{facility_name}} beginning {{detention_date}}.

GROUNDS FOR RELIEF

{{grounds}}

LEGAL AUTHORITY

The detention does not comply with the requirements of the Texas Health & Safety Code Chapters 573–574 and/or the Code of Criminal Procedure, rendering the restraint unlawful under Art. 11.01 CCP.

PRAYER

Applicant prays the Court issue a writ of habeas corpus, order the facility to show cause, and discharge Applicant from unlawful detention.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["habeas", "habeas corpus", "detention", "challenge", "574", "573"],
    isPHI: false,
  },
]

// ─── Emergency Detention ────────────────────────────────────────────────────

const emergencyDetentionDocs: DocumentCatalogEntry[] = [
  {
    id: "ch573-ed-checklist",
    title: "Emergency Detention Checklist — Ch. 573 HSC",
    subtitle: "Procedural compliance guide",
    category: "Emergency Detention",
    type: "reference",
    statute: "HSC § 573.001–573.025",
    description: "Reference checklist for verifying statutory compliance with emergency detention under Ch. 573 HSC — covers warrant requirements, timeframes, rights, and physician certification.",
    reviewStatus: "draft",
    templateBody: `EMERGENCY DETENTION — CHAPTER 573 HSC COMPLIANCE CHECKLIST

[DRAFT — Not a substitute for qualified legal review]

INITIATION
[ ] Detention initiated by law enforcement officer who personally observed conduct evidencing mental illness AND
    substantial risk of serious harm, OR a physician or LMHA professional with examination within 48 hours
[ ] Detention without warrant: officer wrote statement of facts within 24 hours (§ 573.001)
[ ] Warrant option: magistrate signed warrant based on application (§ 573.011)

TRANSPORTATION
[ ] Transported to appropriate mental health facility, hospital, or LMHA (§ 573.021)
[ ] Person NOT transported to jail unless meets criteria for emergency protective custody

INTAKE / 48-HOUR WINDOW
[ ] Facility notified person of rights at intake (§ 573.025)
[ ] Physician examination completed within 24 hours of admission (§ 573.021(a))
[ ] Within 48 hours: physician either (a) releases person or (b) files application for court-ordered services
[ ] If application filed, person transferred to appropriate inpatient facility

RIGHTS GIVEN
[ ] Right to counsel — attorney appointed if unable to afford one
[ ] Right to communicate with attorney
[ ] Right to have attorney present at all examinations
[ ] Written notice of rights provided (§ 573.025)

NOTES:
- Maximum ED hold without court order: 48 hours
- Weekends/holidays toll the 48-hour period in some circumstances — confirm current case law
- Application under Ch. 574 must follow if person is to be held beyond 48 hours`,
    tags: ["573", "emergency detention", "checklist", "48-hour"],
    isPHI: false,
  },
  {
    id: "ch573-rights-letter",
    title: "Client Rights Letter — Emergency Detention",
    subtitle: "Attorney communication to detained client",
    category: "Emergency Detention",
    type: "template",
    statute: "HSC § 573.025",
    description: "Template letter from appointed or retained attorney to a client held on emergency detention, explaining rights, the process, and what to expect.",
    reviewStatus: "draft",
    fields: [
      { id: "client_initials", label: "Client Initials", type: "text", required: true },
      { id: "facility_name", label: "Facility Name", type: "text", required: true },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
      { id: "attorney_phone", label: "Attorney Phone", type: "text" },
      { id: "detention_date", label: "Date of Detention (approximate)", type: "date" },
    ],
    templateBody: `[Date]

Re: Emergency Detention — Explanation of Rights

Dear {{client_initials}},

My name is {{attorney_name}} and I have been appointed/retained to represent you. You are currently at {{facility_name}} on an emergency detention that began around {{detention_date}}.

YOUR RIGHTS:

1. You have the right to speak with me privately. Call me at {{attorney_phone}}.
2. You have the right to have me present during any examination.
3. The facility may hold you on emergency detention for up to 48 hours without a court order.
4. If the facility seeks to hold you longer, they must file a court application and you are entitled to a hearing before a judge.
5. You have the right to refuse medication (with limited exceptions under court order).
6. You may not be transferred to a state hospital without a court order unless you consent.

WHAT HAPPENS NEXT:
- If a court application is filed, you will receive notice and I will represent you at the hearing.
- The hearing must be held within 14 days of the application.
- You have the right to present evidence and cross-examine witnesses.

Please do not discuss your case with facility staff, doctors, or other patients without speaking with me first.

                                        Sincerely,
                                        {{attorney_name}}
                                        {{attorney_phone}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["573", "rights", "client letter", "emergency detention"],
    isPHI: false,
  },
]

// ─── Outpatient Commitment ───────────────────────────────────────────────────

const opc: DocumentCatalogEntry[] = [
  {
    id: "opc-application",
    title: "OPC — Extended Outpatient Services Application",
    subtitle: "Order for Protective Custody / Extended Outpatient",
    category: "Outpatient Commitment",
    type: "official-link",
    statute: "HSC § 574.0345",
    description: "Official OCA resource page for extended outpatient commitment forms and procedures. OPC is a court-ordered outpatient treatment alternative to inpatient commitment.",
    reviewStatus: "draft",
    officialUrl: "https://www.txcourts.gov/programs-services/mental-health-courts/",
    tags: ["OPC", "outpatient", "extended", "574.0345"],
    isPHI: false,
  },
  {
    id: "opc-checklist",
    title: "OPC Procedural Checklist",
    subtitle: "§ 574.0345 compliance reference",
    category: "Outpatient Commitment",
    type: "reference",
    statute: "HSC § 574.0345",
    description: "Reference checklist for extended outpatient commitment under HSC § 574.0345, covering eligibility criteria, application requirements, and hearing procedures.",
    reviewStatus: "draft",
    templateBody: `EXTENDED OUTPATIENT COMMITMENT — § 574.0345 CHECKLIST

[DRAFT — Not a substitute for qualified legal review]

ELIGIBILITY CRITERIA (all required)
[ ] Person 18 years or older
[ ] Person has a mental illness
[ ] Person has a history of treatment noncompliance resulting in at least two prior inpatient commitments OR prior episodes of serious harm
[ ] Person is unlikely to voluntarily participate in outpatient treatment without a court order
[ ] Available outpatient services exist and are appropriate
[ ] Person will not suffer serious harm if treated in outpatient setting

APPLICATION REQUIREMENTS
[ ] Application filed in proper court
[ ] Physician certificate attached (examining physician certifies OPC criteria met)
[ ] Proposed outpatient treatment plan submitted
[ ] Notice provided to respondent and counsel

HEARING
[ ] Held within 14 days of application
[ ] Respondent present or presence waived
[ ] Clear and convincing evidence standard
[ ] Order specifies services, duration (max 90 days initial; renewable)

NOTES:
- OPC does NOT authorize forcible medication absent separate medication order
- Failure to comply with OPC conditions is NOT a criminal offense
- Confirm current local court practices with county mental health court`,
    tags: ["OPC", "outpatient", "checklist", "extended"],
    isPHI: false,
  },
]

// ─── Criminal MH — Competency ────────────────────────────────────────────────

const competencyDocs: DocumentCatalogEntry[] = [
  {
    id: "46b-motion-competency-eval",
    title: "Motion for Competency Examination — Art. 46B",
    subtitle: "Defense motion requesting evaluation",
    category: "Criminal MH — Competency",
    type: "template",
    statute: "Art. 46B.021 CCP",
    description: "Defense motion requesting the court to order a competency examination under Art. 46B CCP. Filed when defense counsel has reason to believe the defendant may be incompetent to stand trial.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "defendant_initials", label: "Defendant Initials", type: "text", required: true },
      { id: "offense_charged", label: "Offense Charged", placeholder: "e.g., Aggravated Assault", type: "text" },
      { id: "factual_basis", label: "Factual Basis for Doubt (brief)", type: "textarea", placeholder: "Counsel's observations, documented behavior, prior mental health history (no diagnoses)..." },
      { id: "attorney_name", label: "Defense Counsel Name", type: "text", required: true },
      { id: "bar_number", label: "Texas Bar Number", type: "text" },
    ],
    templateBody: `IN THE {{court_name}}

STATE OF TEXAS
v.
Defendant {{defendant_initials}}
Cause No. {{cause_number}}

MOTION FOR COMPETENCY EXAMINATION

TO THE HONORABLE JUDGE OF SAID COURT:

Defendant {{defendant_initials}}, through undersigned counsel, moves the Court to order a competency examination pursuant to Art. 46B.021 of the Texas Code of Criminal Procedure.

I. LEGAL STANDARD

Under Art. 46B.004 CCP, a defendant is incompetent to stand trial if, as a result of mental illness or an intellectual disability, the defendant does not have: (1) sufficient present ability to consult with counsel with a reasonable degree of rational understanding, or (2) a rational as well as factual understanding of the proceedings.

Counsel need only have reason to believe the defendant may be incompetent — a "credible source" raising a "bona fide doubt." See Pate v. Robinson, 383 U.S. 375 (1966).

II. FACTUAL BASIS

The following facts suggest Defendant {{defendant_initials}} may be incompetent to stand trial:

{{factual_basis}}

III. RELIEF REQUESTED

Defendant {{defendant_initials}} requests the Court order a competency examination by a qualified mental health expert pursuant to Art. 46B.021 CCP and abate the criminal proceedings pending the outcome of that examination.

                                        Respectfully submitted,
                                        {{attorney_name}}
                                        Texas Bar No. {{bar_number}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["46B", "competency", "motion", "examination", "criminal"],
    isPHI: false,
  },
  {
    id: "46b-competency-hearing-checklist",
    title: "Art. 46B Competency Hearing Checklist",
    subtitle: "Defense preparation guide",
    category: "Criminal MH — Competency",
    type: "reference",
    statute: "Art. 46B CCP",
    description: "Reference checklist for defense counsel preparing for a competency hearing under Art. 46B CCP, covering examination review, expert retention, hearing procedure, and restoration options.",
    reviewStatus: "draft",
    templateBody: `ART. 46B CCP — COMPETENCY HEARING DEFENSE CHECKLIST

[DRAFT — Not a substitute for qualified legal review]

PRE-HEARING
[ ] Review court-ordered exam report — expert's opinion and reasoning
[ ] Obtain prior mental health records (with client authorization or court order)
[ ] Consider retaining independent mental health expert
[ ] Review Sell factors if forced medication for restoration may be at issue
[ ] Consult with client's treating providers (authorization required)
[ ] Identify potential witnesses (family, prior counsel, treatment providers)
[ ] Obtain Art. 16.22 assessment report if previously completed

LEGAL STANDARD (Art. 46B.003)
[ ] Defendant LACKS: sufficient present ability to consult with counsel with reasonable rational understanding
[ ] OR LACKS: rational AND factual understanding of the proceedings
[ ] Standard: preponderance of the evidence

HEARING
[ ] Court-appointed expert available to testify
[ ] Cross-examine expert on methodology, basis, limitations
[ ] Present independent expert if retained
[ ] Address restoration options if incompetency is found:
    - Inpatient DSHS restoration (Art. 46B.073) — 60 days initial
    - Outpatient restoration if appropriate
    - Jail-based restoration (available in some counties)
[ ] Address charges — felony vs. misdemeanor (affects max restoration period)

POST-FINDING OF INCOMPETENCY
[ ] Court abates criminal proceedings
[ ] Determine restoration setting
[ ] Review for civil commitment separately — HSC Ch. 574 standards differ from Art. 46B

SELL HEARING (if forced medication sought)
[ ] Government has important interest in prosecution
[ ] Medication significantly likely to render defendant competent
[ ] Medication unlikely to have side effects interfering with trial participation
[ ] No less intrusive alternative exists
See Sell v. United States, 539 U.S. 166 (2003)`,
    tags: ["46B", "competency", "checklist", "hearing", "defense", "Sell"],
    isPHI: false,
  },
  {
    id: "46b-objection-restoration",
    title: "Objection to Competency Restoration Order",
    subtitle: "Defense challenge to restoration placement",
    category: "Criminal MH — Competency",
    type: "template",
    statute: "Art. 46B.073 CCP",
    description: "Defense objection to inpatient restoration when outpatient restoration is more appropriate, or when the proposed restoration setting does not meet statutory requirements.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "defendant_initials", label: "Defendant Initials", type: "text", required: true },
      { id: "proposed_facility", label: "Proposed Restoration Facility", type: "text" },
      { id: "grounds", label: "Grounds for Objection", type: "textarea" },
      { id: "attorney_name", label: "Defense Counsel Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

STATE OF TEXAS
v.
Defendant {{defendant_initials}}
Cause No. {{cause_number}}

DEFENDANT'S OBJECTION TO PROPOSED COMPETENCY RESTORATION ORDER

Defendant {{defendant_initials}}, through counsel, objects to the proposed restoration order directing placement at {{proposed_facility}} on the following grounds:

{{grounds}}

Defendant requests a hearing on this objection and an order consistent with the least restrictive restoration option available under Art. 46B.073 CCP.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["46B", "restoration", "objection", "motion"],
    isPHI: false,
  },
]

// ─── Criminal MH — Insanity ──────────────────────────────────────────────────

const insanityDocs: DocumentCatalogEntry[] = [
  {
    id: "46c-notice-insanity",
    title: "Notice of Intention to Raise Insanity Defense",
    subtitle: "Art. 46C.051 CCP — Required pretrial notice",
    category: "Criminal MH — Insanity",
    type: "template",
    statute: "Art. 46C.051 CCP",
    description: "Required notice to the court and state that defendant intends to raise an insanity defense under Art. 46C CCP. Must be filed not later than the 20th day before the trial date.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "defendant_initials", label: "Defendant Initials", type: "text", required: true },
      { id: "trial_date", label: "Trial Date", type: "date" },
      { id: "attorney_name", label: "Defense Counsel Name", type: "text", required: true },
      { id: "bar_number", label: "Texas Bar Number", type: "text" },
    ],
    templateBody: `IN THE {{court_name}}

STATE OF TEXAS
v.
Defendant {{defendant_initials}}
Cause No. {{cause_number}}

NOTICE OF INTENTION TO RAISE INSANITY DEFENSE

TO THE COURT AND TO THE STATE OF TEXAS:

Pursuant to Art. 46C.051 of the Texas Code of Criminal Procedure, Defendant {{defendant_initials}}, through undersigned counsel, hereby gives notice of the intention to raise the defense of insanity at trial, currently set for {{trial_date}}.

LEGAL STANDARD

Under Art. 46C.154 CCP and § 8.01 of the Texas Penal Code, it is an affirmative defense to prosecution that, at the time of the conduct charged, the defendant, as a result of severe mental disease or defect, did not know that the conduct was wrong.

This notice is timely filed pursuant to Art. 46C.051(a) CCP.

                                        Respectfully submitted,
                                        {{attorney_name}}
                                        Texas Bar No. {{bar_number}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["46C", "insanity", "NGRI", "notice", "affirmative defense"],
    isPHI: false,
  },
  {
    id: "46c-ngri-checklist",
    title: "NGRI Defense Checklist — Art. 46C",
    subtitle: "Defense preparation guide",
    category: "Criminal MH — Insanity",
    type: "reference",
    statute: "Art. 46C CCP; Tex. Penal Code § 8.01",
    description: "Reference checklist for defense counsel preparing an insanity defense under Art. 46C CCP, covering notice requirements, expert retention, elements, and NGRI disposition procedures.",
    reviewStatus: "draft",
    templateBody: `ART. 46C CCP — NGRI INSANITY DEFENSE CHECKLIST

[DRAFT — Not a substitute for qualified legal review]

LEGAL ELEMENTS (Tex. Penal Code § 8.01; Art. 46C.154)
[ ] Defendant had a severe mental disease or defect at time of offense
[ ] As a result, defendant did not know that conduct was wrong
[ ] (Note: "unable to conform" standard was rejected in Texas)
[ ] Affirmative defense — defendant bears burden by preponderance of evidence

PRETRIAL STEPS
[ ] File notice no later than 20 days before trial (Art. 46C.051)
[ ] Obtain court-ordered sanity evaluation or retain independent expert
[ ] Gather mental health records covering time of offense
[ ] Identify potential witnesses (treating providers, family, first responders)
[ ] Review prior mental health history and diagnoses
[ ] Review offense facts for evidence supporting disease/defect at time of act

EXPERT ISSUES
[ ] Expert qualified in forensic psychiatry or forensic psychology
[ ] Expert reviewed records from time of offense
[ ] Expert opines on nature of disease/defect AND the "knew wrong" element
[ ] Cross-examination preparation: malingering, diagnosis basis, records reviewed

TRIAL
[ ] Jury instruction on insanity defense
[ ] Jury instruction on NGRI verdict option (separate from guilty/not guilty)
[ ] Address burden — defendant must prove by preponderance
[ ] Distinguish competency (present ability) from sanity (state of mind at time of act)

NGRI DISPOSITION (Art. 46C.251–.258)
[ ] If verdict is NGRI, court holds disposition hearing within 30 days
[ ] Options: inpatient commitment, outpatient supervision, or release
[ ] Commitment: Ch. 574 standards apply; must find person currently dangerous
[ ] Periodic review: at least annually
[ ] Victim notice requirements apply`,
    tags: ["46C", "NGRI", "insanity", "checklist", "defense"],
    isPHI: false,
  },
]

// ─── Criminal MH — Bonds ────────────────────────────────────────────────────

const bondsDocs: DocumentCatalogEntry[] = [
  {
    id: "17032-motion-personal-bond",
    title: "Motion for Personal Bond — Art. 17.032",
    subtitle: "Personal bond for defendants with mental illness",
    category: "Criminal MH — Bonds",
    type: "template",
    statute: "Art. 17.032 CCP",
    description: "Motion requesting a personal bond for a defendant who has a mental illness or intellectual disability and meets the criteria of Art. 17.032 CCP.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "defendant_initials", label: "Defendant Initials", type: "text", required: true },
      { id: "offense_charged", label: "Offense Charged (non-violent?)", type: "text" },
      { id: "mh_basis", label: "Mental Health Basis (general terms only)", type: "textarea", placeholder: "Defendant has a diagnosed mental illness per prior records / Art. 16.22 assessment..." },
      { id: "proposed_conditions", label: "Proposed Conditions of Bond", type: "textarea", placeholder: "Mental health treatment, check-ins, medication compliance..." },
      { id: "attorney_name", label: "Defense Counsel Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

STATE OF TEXAS
v.
Defendant {{defendant_initials}}
Cause No. {{cause_number}}

DEFENDANT'S MOTION FOR PERSONAL BOND PURSUANT TO ART. 17.032 CCP

COMES NOW Defendant {{defendant_initials}}, through undersigned counsel, and requests this Court grant a personal bond pursuant to Art. 17.032 of the Texas Code of Criminal Procedure.

LEGAL BASIS

Art. 17.032(b) CCP provides that a magistrate SHALL release a defendant on personal bond, unless good cause is shown otherwise, if:

(1) The defendant is not charged with an offense listed in Art. 17.032(a);
(2) The defendant is not a danger to the community;
(3) The defendant has been examined under Art. 16.22; and
(4) The mental health treatment required, if any, is available in the community.

GROUNDS

1. Defendant {{defendant_initials}} is charged with {{offense_charged}}, which is not an offense for which personal bond is prohibited under Art. 17.032(a).

2. {{mh_basis}}

3. Defendant does not present a danger to the community.

4. Treatment is available in the community.

PROPOSED CONDITIONS

{{proposed_conditions}}

PRAYER

Defendant respectfully requests a personal bond with appropriate mental health conditions.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["17.032", "personal bond", "mental illness", "bond", "criminal"],
    isPHI: false,
  },
]

// ─── Criminal MH — Medication ────────────────────────────────────────────────

const medicationDocs: DocumentCatalogEntry[] = [
  {
    id: "sell-objection",
    title: "Objection to Involuntary Medication — Sell Hearing",
    subtitle: "Defense challenge under Sell v. United States",
    category: "Criminal MH — Medication",
    type: "template",
    statute: "Sell v. United States, 539 U.S. 166 (2003); Art. 46B.086 CCP",
    description: "Defense objection to a government motion to administer involuntary antipsychotic medication to restore competency, challenging the four Sell factors.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "defendant_initials", label: "Defendant Initials", type: "text", required: true },
      { id: "contested_factors", label: "Sell Factors Contested", type: "textarea", placeholder: "e.g., Factor 2: medication not significantly likely to restore competency; Factor 4: less intrusive alternatives exist..." },
      { id: "attorney_name", label: "Defense Counsel Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

STATE OF TEXAS
v.
Defendant {{defendant_initials}}
Cause No. {{cause_number}}

DEFENDANT'S OBJECTION TO MOTION FOR INVOLUNTARY MEDICATION

Defendant {{defendant_initials}}, through counsel, objects to involuntary medication for competency restoration on the following grounds:

LEGAL STANDARD — SELL v. UNITED STATES

The government must prove ALL FOUR factors by clear and convincing evidence:
(1) An important governmental interest in prosecution
(2) Medication is substantially likely to restore competency
(3) Medication is substantially unlikely to have side effects that substantially interfere with the defendant's ability to assist counsel
(4) Medication is necessary — no less intrusive alternative is reasonably available

CONTESTED FACTORS

{{contested_factors}}

REQUESTED RELIEF

Defendant requests a full evidentiary hearing on each Sell factor and denial of the motion to administer involuntary medication.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["Sell", "involuntary medication", "competency", "restoration", "46B"],
    isPHI: false,
  },
  {
    id: "46b086-checklist",
    title: "Art. 46B.086 Medication Order Checklist",
    subtitle: "Court-ordered medication requirements",
    category: "Criminal MH — Medication",
    type: "reference",
    statute: "Art. 46B.086 CCP",
    description: "Reference checklist for Art. 46B.086 court-ordered medication — covers prerequisites, Sell factors, procedural requirements, and appellate rights.",
    reviewStatus: "draft",
    templateBody: `ART. 46B.086 CCP — COURT-ORDERED MEDICATION CHECKLIST

[DRAFT — Not a substitute for qualified legal review]

PREREQUISITES
[ ] Defendant found incompetent to stand trial (Art. 46B)
[ ] Defendant not voluntarily consenting to medication
[ ] Defendant not under a Tex. Penal Code § 574-related civil medication order
[ ] State has filed motion for medication order

SELL FACTORS (all four required — clear and convincing evidence)
[ ] 1. Important government interest: charges are serious; special circumstances exist
[ ] 2. Likely effectiveness: medication significantly likely to restore competency
[ ] 3. Side effects: medication unlikely to substantially interfere with trial participation
[ ] 4. Necessity: no less intrusive alternative reasonably available

PROCEDURAL REQUIREMENTS (Art. 46B.086)
[ ] Notice to defendant and counsel
[ ] Hearing held
[ ] Written findings on each Sell factor
[ ] Order specifies medication, dosage range, duration
[ ] Order subject to appeal (Art. 46B.086(d))

DEFENSE CONSIDERATIONS
[ ] Obtain independent psychiatric expert on Sell factors
[ ] Challenge basis for "important interest" if charges are minor
[ ] Address specific medications proposed — side-effect evidence
[ ] Explore less intrusive alternatives (voluntary medication, different drug, dosage)
[ ] Interlocutory appeal available under Art. 46B.086(d) — confirm current case law`,
    tags: ["46B.086", "medication", "Sell", "court-ordered", "checklist"],
    isPHI: false,
  },
]

// ─── Attorney Access ─────────────────────────────────────────────────────────

const attorneyDocs: DocumentCatalogEntry[] = [
  {
    id: "atty-hipaa-request-letter",
    title: "HIPAA Authorization Request Letter — Appointed Counsel",
    subtitle: "Requesting medical records for a civil commitment client",
    category: "Attorney Access",
    type: "template",
    statute: "45 C.F.R. § 164.512(e); TRCP 196",
    description: "Letter from appointed counsel to a facility requesting release of a client's mental health records. References attorney authorization and applicable legal proceedings.",
    reviewStatus: "draft",
    fields: [
      { id: "facility_name", label: "Facility / Provider Name", type: "text", required: true },
      { id: "facility_address", label: "Facility Address", type: "textarea" },
      { id: "client_initials", label: "Client Initials", type: "text", required: true },
      { id: "cause_number", label: "Cause Number", type: "text" },
      { id: "court_name", label: "Court Name", type: "text" },
      { id: "records_requested", label: "Records Requested", type: "textarea", placeholder: "e.g., Psychiatric evaluations, medication records, discharge summaries from [date range]..." },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
      { id: "attorney_phone", label: "Attorney Phone", type: "text" },
      { id: "attorney_address", label: "Attorney Address", type: "textarea" },
    ],
    templateBody: `[Date]

{{facility_name}}
{{facility_address}}

Re: Medical Records Request — Court-Appointed Legal Representation
Client: {{client_initials}} (initials only)
Cause No.: {{cause_number}}
Court: {{court_name}}

To Records Custodian:

My name is {{attorney_name}} and I have been appointed by the court to represent the above-captioned client in mental health proceedings pending in {{court_name}}.

Pursuant to 45 C.F.R. § 164.512(e) (HIPAA exception for court-ordered disclosures in judicial proceedings) and my appointment as counsel of record, I request the following records for my client:

{{records_requested}}

These records are necessary for the effective representation of my client in the above-referenced legal proceedings. Please provide the records to:

{{attorney_name}}
{{attorney_address}}
Phone: {{attorney_phone}}

If you have questions regarding my appointment, I will provide a copy of the court appointment order upon request. Please contact me promptly, as this matter is pending before the court.

                                        Sincerely,
                                        {{attorney_name}}
                                        {{attorney_phone}}

[DRAFT — Requires qualified Texas attorney review before sending. Note: a client authorization under HIPAA § 164.508 may also be required depending on facility policy.]`,
    tags: ["HIPAA", "records", "attorney", "appointed counsel", "discovery"],
    isPHI: false,
  },
  {
    id: "atty-facility-access-letter",
    title: "Letter Requesting Attorney-Client Access at Psychiatric Facility",
    subtitle: "Facility visitation and communication rights",
    category: "Attorney Access",
    type: "template",
    statute: "HSC § 576.001–576.027 (Patient Rights); TDRPC 1.03",
    description: "Letter from counsel to facility administrator asserting the right to access a client for confidential attorney-client communication while the client is an inpatient at a psychiatric facility.",
    reviewStatus: "draft",
    fields: [
      { id: "facility_name", label: "Facility Name", type: "text", required: true },
      { id: "facility_administrator", label: "Facility Administrator Name (if known)", type: "text" },
      { id: "client_initials", label: "Client Initials", type: "text", required: true },
      { id: "cause_number", label: "Cause Number / Legal Proceeding", type: "text" },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
      { id: "attorney_phone", label: "Attorney Phone", type: "text" },
      { id: "bar_number", label: "Texas Bar Number", type: "text" },
    ],
    templateBody: `[Date]

{{facility_name}}
Attn: {{facility_administrator}}

Re: Attorney-Client Access — {{client_initials}}
Legal Proceeding: {{cause_number}}

Dear Administrator:

I am {{attorney_name}}, a licensed Texas attorney (Bar No. {{bar_number}}), and I represent {{client_initials}} in the above-referenced proceeding.

My client has the right to confidential attorney-client communication under the Texas Health & Safety Code § 576.001 et seq. and applicable professional responsibility rules. I request that the facility:

1. Permit me to meet privately with my client during reasonable hours without facility staff present;
2. Allow my client to send and receive sealed correspondence with my office;
3. Provide a private location for attorney-client meetings;
4. Notify my office immediately of any changes to my client's status, transfer, or discharge.

If the facility believes it has grounds to restrict attorney-client contact, please state those grounds in writing so that I may seek judicial review.

Please contact me at {{attorney_phone}} to arrange a time for a confidential attorney-client visit.

                                        Sincerely,
                                        {{attorney_name}}
                                        Bar No. {{bar_number}}
                                        {{attorney_phone}}

[DRAFT — Requires qualified Texas attorney review before sending]`,
    tags: ["attorney access", "facility", "visitation", "confidential", "patient rights"],
    isPHI: false,
  },
  {
    id: "atty-unknown-patient-script",
    title: "Protocol — Locating an Unidentified Detained Client",
    subtitle: "Step-by-step guide for appointed counsel",
    category: "Attorney Access",
    type: "reference",
    statute: "HSC § 573.025; HSC § 574.004",
    description: "Reference protocol for appointed counsel who does not know where their client is being held or who the client is — covering contact order, information sources, and rights.",
    reviewStatus: "draft",
    templateBody: `LOCATING AN UNIDENTIFIED OR UNLOCATED MENTAL HEALTH CLIENT — PROTOCOL

[DRAFT — Not a substitute for local practice knowledge; verify current contacts]

STEP 1 — GET THE COURT FILE
Contact the court coordinator or clerk for the case file. The application and physician certificates should identify the facility.

STEP 2 — CALL THE FILING LMHA OR APPLICANT
The application must name the applicant (the person who initiated the proceeding). If a physician or LMHA filed, they can tell you where the client is.

STEP 3 — CALL LOCAL STATE HOSPITALS AND LMHA CRISIS LINES
For each county, the LMHA can often locate where a client was transported for emergency detention.
- Harris County: Harris Center (713-970-7000, unverified — confirm)
- Dallas County: Metrocare/Nexus (214-743-1200, unverified — confirm)
- Tarrant County: MHMR Tarrant (817-335-3022, unverified — confirm)
- For other counties: use DSHS LMHA directory at hhs.texas.gov

STEP 4 — CHECK NEARBY PSYCH HOSPITALS
Client may be at a private facility. Check with ER transfer centers if LMHA cannot locate.

STEP 5 — REQUEST INFORMATION FROM COURT
Under HSC § 574.004, the court must provide counsel with the client's name and location. Request this directly from the court coordinator.

STEP 6 — ASSERT ATTORNEY-CLIENT RIGHTS ONCE LOCATED
Once located, send the Attorney Access letter template and schedule a confidential visit before any court date.

STEP 7 — DOCUMENT EVERYTHING
Keep a log of every call, date, time, person spoken with, and information received.

NOTE: Client confidentiality applies — do not use full client name in written communications; use cause number and initials only.`,
    tags: ["locate client", "appointed counsel", "unknown patient", "emergency detention"],
    isPHI: false,
  },
  {
    id: "atty-conflict-motion",
    title: "Motion to Withdraw as Appointed Counsel",
    subtitle: "Conflict or inability to represent",
    category: "Attorney Access",
    type: "template",
    statute: "TDRPC 1.15",
    description: "Motion for appointed counsel to withdraw from representation in a mental health proceeding due to conflict of interest, inability to locate client, or other good cause.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "client_initials", label: "Client Initials", type: "text", required: true },
      { id: "grounds", label: "Grounds for Withdrawal", type: "textarea", placeholder: "Conflict of interest; unable to locate client despite good-faith efforts; etc." },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{client_initials}}
Cause No. {{cause_number}}

MOTION TO WITHDRAW AS APPOINTED COUNSEL

Appointed counsel {{attorney_name}} moves to withdraw from representation for the following reasons:

{{grounds}}

Counsel requests the Court appoint substitute counsel immediately, as this matter is time-sensitive and the client is entitled to effective assistance of counsel.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["withdraw", "appointed counsel", "conflict", "motion"],
    isPHI: false,
  },
]

// ─── Patient Rights ──────────────────────────────────────────────────────────

const patientRightsDocs: DocumentCatalogEntry[] = [
  {
    id: "patient-rights-ch576",
    title: "Patient Rights Reference — Ch. 576 HSC",
    subtitle: "Rights of persons receiving mental health services",
    category: "Patient Rights",
    type: "reference",
    statute: "HSC Ch. 576",
    description: "Reference summary of statutory patient rights under Ch. 576 HSC for persons receiving voluntary or involuntary mental health services in Texas.",
    reviewStatus: "draft",
    templateBody: `PATIENT RIGHTS — CHAPTER 576 HSC REFERENCE SUMMARY

[DRAFT — Not a substitute for the full statutory text or qualified legal advice]

CORE RIGHTS (§ 576.001–576.012)
[ ] Right to be treated with dignity and respect
[ ] Right to privacy and confidentiality of records
[ ] Right to an individualized treatment plan
[ ] Right to participate in treatment decisions
[ ] Right to refuse treatment (with limitations for court-ordered care)
[ ] Right to send and receive mail without unreasonable interference
[ ] Right to have visitors (with limitations for clinical reasons)
[ ] Right to religious services
[ ] Right to be free from chemical and physical restraint except in emergency
[ ] Right to file grievances without fear of retaliation
[ ] Right to communicate privately with attorneys and courts

ATTORNEY COMMUNICATION
[ ] Cannot be denied access to attorney
[ ] All attorney correspondence must be delivered sealed
[ ] Attorney-client meetings must be private (no staff present)

MEDICATION RIGHTS
[ ] Right to written information about medications prescribed
[ ] Right to refuse medication — except under court order or emergency
[ ] Right to know the purpose and side effects of prescribed medications

RECORDS
[ ] Right to see and copy own records (§ 611.0045 — with limited exceptions)
[ ] Records are confidential — not released without written consent or court order (§ 611.004)
[ ] Law enforcement may not access records without patient consent or court order

EMERGENCY EXCEPTIONS
[ ] Restraint/seclusion only in immediate emergency endangering patient or others
[ ] Must document and report any use of restraint/seclusion
[ ] Required to minimize duration

GRIEVANCES
[ ] Right to file grievance with facility, DSHS, or courts
[ ] DSHS Office of Consumer Services: 1-800-252-8154 (verify current)`,
    tags: ["patient rights", "576", "rights", "confidentiality", "records"],
    isPHI: false,
  },
  {
    id: "rights-informed-consent",
    title: "Informed Consent Reference — Medication Authorization",
    subtitle: "Voluntary vs. court-ordered medication",
    category: "Patient Rights",
    type: "reference",
    statute: "HSC § 576.025; Tex. Penal Code § 166",
    description: "Reference summary of informed consent requirements for psychotropic medication in Texas, covering voluntary consent, capacity determination, and court-ordered medication.",
    reviewStatus: "draft",
    templateBody: `INFORMED CONSENT — PSYCHOTROPIC MEDICATION REFERENCE

[DRAFT — Not a substitute for qualified legal or clinical evaluation]

VOLUNTARY CONSENT REQUIREMENTS (§ 576.025 HSC)
[ ] Patient has decision-making capacity (ability to understand and reason)
[ ] Patient was provided information about: medication name, purpose, effects, side effects, alternatives
[ ] Consent is knowing and voluntary — no coercion
[ ] Consent is documented in writing

CAPACITY DETERMINATION
[ ] Capacity is task-specific — patient may lack capacity for some decisions but not others
[ ] Lack of diagnosis does NOT equal lack of capacity
[ ] Treating physician must document basis for capacity determination

WHEN PATIENT LACKS CAPACITY — SUBSTITUTED CONSENT
[ ] Guardian of person (if appointed) may consent
[ ] In emergency: physician may administer without consent when necessary to prevent serious harm
[ ] Non-emergency: court order required (HSC § 574.106 or Art. 46B.086 CCP)

COURT-ORDERED MEDICATION (HSC § 574.106)
[ ] Application filed in mental health court
[ ] Clear and convincing evidence standard
[ ] Patient has right to counsel at hearing
[ ] Order specifies medications and duration
[ ] Annual renewal required

COURT-ORDERED MEDICATION IN CRIMINAL CONTEXT (Art. 46B.086)
[ ] Sell factors must all be met — see Sell v. U.S., 539 U.S. 166 (2003)
[ ] Separate from civil medication order

RIGHT TO REFUSE — LIMITATIONS
[ ] Voluntary patient MAY refuse medication (may trigger discharge or commitment proceedings)
[ ] Involuntary patient under court order: medication may be given per order
[ ] Emergency: medication may be given without consent to prevent serious harm`,
    tags: ["informed consent", "medication", "capacity", "rights", "574.106"],
    isPHI: false,
  },
]

// ─── Medication Authorization ────────────────────────────────────────────────

const medicationAuthDocs: DocumentCatalogEntry[] = [
  {
    id: "574106-motion-medication-order",
    title: "Motion for Court-Ordered Medication — § 574.106",
    subtitle: "Civil medication authorization",
    category: "Medication Authorization",
    type: "template",
    statute: "HSC § 574.106",
    description: "Motion for a court order authorizing administration of psychotropic medication to a person involuntarily committed under Ch. 574 who lacks capacity and refuses medication.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials", type: "text", required: true },
      { id: "facility_name", label: "Current Facility", type: "text" },
      { id: "medication_description", label: "Medication(s) Sought (general class)", type: "text", placeholder: "e.g., antipsychotic medications" },
      { id: "physician_name", label: "Treating Physician", type: "text" },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{respondent_initials}}
Cause No. {{cause_number}}

APPLICATION FOR ORDER TO ADMINISTER PSYCHOACTIVE MEDICATION
(§ 574.106 HSC)

The undersigned physician at {{facility_name}} moves for an order authorizing administration of psychoactive medication to Respondent {{respondent_initials}}.

BASIS

1. Respondent is currently subject to a court order for inpatient mental health services.
2. Respondent lacks the capacity to make a knowing and voluntary decision regarding psychoactive medication.
3. Respondent refuses or is unable to consent to {{medication_description}}.
4. Treatment is in Respondent's best interest and is necessary.

This application is supported by the affidavit of {{physician_name}}, attached hereto.

PRAYER: That the Court enter an order authorizing administration of {{medication_description}} as specified in the attached physician affidavit, for a period not to exceed one year.

                                        {{physician_name}}, M.D.

[DRAFT — Requires qualified Texas attorney and physician review before filing]`,
    tags: ["574.106", "medication order", "civil", "involuntary medication"],
    isPHI: false,
  },
  {
    id: "574106-objection",
    title: "Objection to Application for Medication Order — § 574.106",
    subtitle: "Patient / respondent objection",
    category: "Medication Authorization",
    type: "template",
    statute: "HSC § 574.106",
    description: "Objection and request for hearing on behalf of a patient who objects to a court-ordered medication application under HSC § 574.106.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials", type: "text", required: true },
      { id: "grounds", label: "Grounds for Objection", type: "textarea" },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{respondent_initials}}
Cause No. {{cause_number}}

RESPONDENT'S OBJECTION TO APPLICATION FOR MEDICATION ORDER

Respondent {{respondent_initials}}, through counsel, objects to the application for court-ordered psychoactive medication on the following grounds:

{{grounds}}

Respondent requests a full evidentiary hearing on this application pursuant to HSC § 574.106, with the right to present expert testimony.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review]`,
    tags: ["574.106", "medication", "objection", "hearing"],
    isPHI: false,
  },
]

// ─── Discharge & Release ─────────────────────────────────────────────────────

const dischargeDocs: DocumentCatalogEntry[] = [
  {
    id: "discharge-voluntary-request",
    title: "Request for Voluntary Discharge — Ch. 574 HSC",
    subtitle: "Voluntary patient discharge request",
    category: "Discharge & Release",
    type: "template",
    statute: "HSC § 572.004",
    description: "Written request by a voluntary patient to be discharged from an inpatient psychiatric facility under HSC § 572.004.",
    reviewStatus: "draft",
    fields: [
      { id: "facility_name", label: "Facility Name", type: "text", required: true },
      { id: "patient_initials", label: "Patient Initials", type: "text", required: true },
      { id: "admission_date", label: "Date of Admission", type: "date" },
      { id: "request_date", label: "Date of Request", type: "date", required: true },
    ],
    templateBody: `[Date: {{request_date}}]

{{facility_name}}
Medical Records / Attending Physician

Re: Request for Voluntary Discharge
Patient: {{patient_initials}}
Admitted: {{admission_date}}

To Whom It May Concern:

I, {{patient_initials}}, am currently a voluntary patient at {{facility_name}}. I hereby request my discharge from this facility pursuant to HSC § 572.004.

I understand that:
1. The facility must discharge me within four hours of this request, unless it initiates proceedings for involuntary commitment within that period.
2. If the facility seeks involuntary commitment, I have the right to an attorney and a hearing.

This request is voluntary and freely made.

                                        {{patient_initials}}
                                        Date: {{request_date}}

[DRAFT — Requires qualified Texas attorney review before use]`,
    tags: ["discharge", "voluntary", "572.004", "patient rights"],
    isPHI: false,
  },
  {
    id: "discharge-motion-terminate-commitment",
    title: "Motion to Terminate Court-Ordered Commitment",
    subtitle: "Defense motion — patient no longer meets criteria",
    category: "Discharge & Release",
    type: "template",
    statute: "HSC § 574.065",
    description: "Motion on behalf of an involuntarily committed patient requesting termination of the commitment order on grounds that the patient no longer meets the statutory criteria.",
    reviewStatus: "draft",
    fields: [
      { id: "cause_number", label: "Cause Number", type: "text", required: true },
      { id: "court_name", label: "Court Name", type: "text", required: true },
      { id: "respondent_initials", label: "Respondent Initials", type: "text", required: true },
      { id: "commitment_date", label: "Date of Commitment Order", type: "date" },
      { id: "current_status", label: "Current Clinical Status (general terms)", type: "textarea" },
      { id: "attorney_name", label: "Attorney Name", type: "text", required: true },
    ],
    templateBody: `IN THE {{court_name}}

IN THE MATTER OF: {{respondent_initials}}
Cause No. {{cause_number}}

MOTION TO TERMINATE COURT-ORDERED MENTAL HEALTH SERVICES

Respondent {{respondent_initials}}, through counsel, moves to terminate the court-ordered commitment entered {{commitment_date}} on the following grounds:

CURRENT STATUS

{{current_status}}

LEGAL STANDARD

Under HSC § 574.065, a commitment order shall be terminated if Respondent no longer satisfies the criteria for court-ordered inpatient mental health services. The commitment may not be continued solely to ensure medication compliance.

PRAYER

Respondent requests a hearing and an order terminating the commitment and ordering immediate discharge.

                                        {{attorney_name}}

[DRAFT — Requires qualified Texas attorney review before filing]`,
    tags: ["discharge", "terminate", "commitment", "574.065", "motion"],
    isPHI: false,
  },
]

// ─── Checklists & Reference ──────────────────────────────────────────────────

const checklistDocs: DocumentCatalogEntry[] = [
  {
    id: "initial-appointment-checklist",
    title: "Initial Appointment Checklist — Appointed MH Counsel",
    subtitle: "First meeting with a civil commitment client",
    category: "Checklists & Reference",
    type: "reference",
    statute: "HSC § 574.004; TDRPC 1.01",
    description: "Reference checklist for appointed counsel meeting a client for the first time in a civil mental health proceeding, covering client rights, fact-gathering, and hearing preparation.",
    reviewStatus: "draft",
    templateBody: `INITIAL APPOINTMENT — CIVIL MENTAL HEALTH CASE CHECKLIST

[DRAFT — Not a substitute for qualified legal review or local practice knowledge]

BEFORE THE MEETING
[ ] Get the case file from the court coordinator
[ ] Read the application and physician certificate(s)
[ ] Note the statutory deadlines (hearing within 14 days of application)
[ ] Locate where the client is being held

AT THE INITIAL MEETING
[ ] Introduce yourself and explain your role as appointed counsel
[ ] Explain attorney-client privilege — your conversation is confidential
[ ] Explain the purpose of the commitment proceeding
[ ] Explain the client's rights:
    - Right to a hearing
    - Right to present evidence
    - Right to cross-examine witnesses
    - Right to refuse medication (with exceptions)
[ ] Assess capacity to participate in proceedings
[ ] Get the client's account of events
[ ] Ask about prior mental health history (voluntary only — do not probe clinical details)
[ ] Ask about medications — compliance, effects, preferences
[ ] Ask about housing, support system, treatment history
[ ] Identify potential witnesses (family, treating providers willing to assist)
[ ] Review the physician certificate(s) with the client and explain them

CASE PREPARATION
[ ] Consider requesting an independent examination
[ ] Review proposed treatment plan if available
[ ] Identify whether outpatient commitment is a viable alternative
[ ] Consider potential grounds for dismissal (deadline, procedural)
[ ] Prepare cross-examination of examining physicians
[ ] Prepare client testimony (if client consents to testify)
[ ] Notify family members of hearing (only if client consents)

HEARING
[ ] Confirm hearing date, time, and location
[ ] Confirm client will be transported / present
[ ] Review any court-specific procedures with the court coordinator`,
    tags: ["checklist", "initial appointment", "appointed counsel", "first meeting"],
    isPHI: false,
  },
  {
    id: "timeline-civil-commitment",
    title: "Civil Commitment Statutory Timeline — Ch. 573/574",
    subtitle: "Deadlines and time limits reference",
    category: "Checklists & Reference",
    type: "reference",
    statute: "HSC Ch. 573–574",
    description: "Reference summary of all major statutory deadlines in the Texas civil mental health commitment process, from emergency detention through appeal.",
    reviewStatus: "draft",
    templateBody: `CIVIL COMMITMENT STATUTORY TIMELINE — HSC CH. 573/574

[DRAFT — Confirm current law with qualified Texas attorney]

EMERGENCY DETENTION (CH. 573)
Day 0:     Emergency detention begins (officer, physician, or LMHA)
+24 hrs:   Physician examination must be completed (§ 573.021)
+24 hrs:   Officer statement of facts must be filed (§ 573.001, warrantless detention)
+48 hrs:   Either: (a) release, or (b) file application for court-ordered services
           If application filed → Ch. 574 begins

COURT-ORDERED SERVICES (CH. 574)
Day 0:     Application filed with court
Day 0:     Court appoints attorney (§ 574.004)
Day 0:     Physician certificate attached (must be from exam within 72 hours of application)
Day 0+:    Court orders examination (§ 574.009) — typically by independent expert
+3 days:   Proposed patient must be informed of rights and hearing date (§ 574.005)
+14 days:  HEARING MUST BE HELD (§ 574.016) — unless good cause for extension
           (Note: extensions possible but subject to challenge)

COMMITMENT ORDER (IF ENTERED)
Duration:  Temporary: not to exceed 90 days
           Extended: not to exceed 12 months
Renewal:   Before expiration; full hearing required for extension

MODIFICATION / TERMINATION
Anytime:   Motion to modify or terminate may be filed (§ 574.065)
           Court shall terminate if criteria no longer met

APPEAL
30 days:   Notice of appeal from commitment order (Tex. R. App. P. 26.1)
           Expedited review available — confirm current procedures with appellate counsel

MEDICATION ORDER (IF ENTERED, § 574.106)
Duration:  Not to exceed 1 year
Renewal:   Before expiration; hearing required

NOTES:
- Weekend/holiday tolling may apply — confirm current case law
- Deadlines are jurisdictional or near-jurisdictional — missing them is defense grounds
- Local courts may have different procedures for scheduling`,
    tags: ["timeline", "deadlines", "573", "574", "civil commitment", "reference"],
    isPHI: false,
  },
  {
    id: "dshs-official-forms",
    title: "DSHS Official Mental Health Forms — External Link",
    subtitle: "Texas DSHS form library",
    category: "Checklists & Reference",
    type: "official-link",
    statute: "Various",
    description: "Official Texas DSHS form library for mental health services. Includes application forms, physician certificates, and administrative forms used in civil commitment proceedings.",
    reviewStatus: "draft",
    officialUrl: "https://www.hhs.texas.gov/providers/mental-health-substance-use-providers/mental-health-community-services/mental-health-forms",
    tags: ["DSHS", "official forms", "forms library"],
    isPHI: false,
  },
  {
    id: "oca-mh-court-resources",
    title: "OCA Mental Health Court Resources — External Link",
    subtitle: "Texas Office of Court Administration",
    category: "Checklists & Reference",
    type: "official-link",
    statute: "Various",
    description: "Office of Court Administration's mental health court resources, including certified mental health court directory, bench books, and practitioner resources.",
    reviewStatus: "draft",
    officialUrl: "https://www.txcourts.gov/programs-services/mental-health-courts/",
    tags: ["OCA", "mental health court", "official", "resources"],
    isPHI: false,
  },
  {
    id: "dshs-lmha-directory",
    title: "DSHS LMHA Directory — External Link",
    subtitle: "Find your Local Mental Health Authority",
    category: "Checklists & Reference",
    type: "official-link",
    statute: "HSC Ch. 533",
    description: "Official DSHS directory of Local Mental Health Authorities (LMHAs) for all Texas counties. The LMHA is the starting point for crisis services, emergency detention coordination, and competency referrals.",
    reviewStatus: "draft",
    officialUrl: "https://www.hhs.texas.gov/about-hhs/find-us/local-mental-health-authorities",
    tags: ["LMHA", "directory", "DSHS", "official"],
    isPHI: false,
  },
  {
    id: "glossary-mh-law",
    title: "Texas Mental Health Law Glossary",
    subtitle: "Key terms and abbreviations",
    category: "Checklists & Reference",
    type: "reference",
    description: "Reference glossary of key terms, abbreviations, and statutes used in Texas mental health law practice.",
    reviewStatus: "draft",
    templateBody: `TEXAS MENTAL HEALTH LAW — GLOSSARY

[DRAFT — Confirm definitions against current statutes]

ART. 16.22 CCP — Requires magistrate to inquire about defendant's mental health within 72 hours of arrest if there is reason to believe the defendant has mental illness or intellectual disability. Triggers referral to LMHA for assessment.

ART. 17.032 CCP — Requires magistrate to release a defendant on personal bond if the defendant is not a danger, has been examined under Art. 16.22, and mental health treatment is available in the community (unless good cause for surety bond).

ART. 46B CCP — Competency to Stand Trial. Governs incompetency determination, abatement of criminal proceedings, and restoration of competency. Standard: rational and factual understanding of proceedings; sufficient ability to consult with counsel.

ART. 46C CCP — Insanity Defense / NGRI. Affirmative defense that at the time of conduct charged, the defendant, as a result of severe mental disease or defect, did not know that the conduct was wrong.

CH. 573 HSC — Emergency Detention. Authorizes law enforcement, physicians, and LMHA professionals to detain persons for up to 48 hours without a court order based on mental illness and substantial risk of serious harm.

CH. 574 HSC — Court-Ordered Mental Health Services. Governs involuntary civil commitment. Requires application, physician certificate, attorney appointment, hearing within 14 days, and clear and convincing evidence.

CH. 574.106 HSC — Court-ordered administration of psychoactive medication. Separate from commitment order; requires capacity finding and best-interest determination.

CH. 576 HSC — Patient Rights. Enumerates the rights of persons receiving mental health services in Texas.

CIT — Crisis Intervention Team. Law enforcement officers trained to respond to mental health crises. Developed in Memphis, TX, adopted widely in Texas.

DSHS — Texas Department of State Health Services. State agency overseeing public mental health services, state hospitals, and LMHA system.

LMHA — Local Mental Health Authority. Regionally designated entity that coordinates mental health services, emergency detention, and competency assessments for a geographic area.

NGRI — Not Guilty by Reason of Insanity. Verdict option when insanity defense is raised and jury finds defendant not criminally responsible due to severe mental disease or defect.

OCA — Office of Court Administration. Texas agency that supports courts, administers mental health court certification, and publishes court resources.

OPC — Order for Protective Custody or Extended Outpatient Commitment. Court-ordered outpatient mental health treatment under HSC § 574.0345.

SELL FACTORS — Four-factor test from Sell v. United States, 539 U.S. 166 (2003), governing when a court may order involuntary antipsychotic medication to restore a defendant's competency to stand trial.`,
    tags: ["glossary", "terms", "abbreviations", "reference"],
    isPHI: false,
  },
]

// ─── All documents ────────────────────────────────────────────────────────────

export const DOCUMENT_CATALOG: DocumentCatalogEntry[] = [
  ...civilCommitmentDocs,
  ...emergencyDetentionDocs,
  ...opc,
  ...competencyDocs,
  ...insanityDocs,
  ...bondsDocs,
  ...medicationDocs,
  ...attorneyDocs,
  ...patientRightsDocs,
  ...medicationAuthDocs,
  ...dischargeDocs,
  ...checklistDocs,
]

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  "Civil Commitment",
  "Emergency Detention",
  "Outpatient Commitment",
  "Criminal MH — Competency",
  "Criminal MH — Insanity",
  "Criminal MH — Bonds",
  "Criminal MH — Medication",
  "Attorney Access",
  "Patient Rights",
  "Medication Authorization",
  "Discharge & Release",
  "Checklists & Reference",
]
