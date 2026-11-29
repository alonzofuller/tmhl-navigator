/**
 * TMHL Navigator — Unified search index for the AI Reference Assistant (Phase 11)
 * Local Fuse.js search over all TMHL content — no external API, no data transmitted.
 * isPHI: false — no patient or client identifiers.
 * "No sensitive data sent/logged" — search is entirely client-side.
 */

import { DOCUMENT_CATALOG } from "./documents"

export type ContentSource =
  | "statute"
  | "procedure"
  | "criminal-mh"
  | "county-contact"
  | "county-procedure"
  | "document-template"
  | "document-reference"
  | "patient-rights"
  | "quick-answer"

export interface SearchEntry {
  id: string
  title: string
  /** All text Fuse.js will search over */
  content: string
  /** Short human-readable citation */
  citation: string
  /** Category label */
  category: string
  source: ContentSource
  /** Deep link to the relevant page or section */
  path: string
  /** Preview text shown in results */
  summary: string
  /** Whether this entry has a definitive answer (vs. "see official source") */
  definitive?: boolean
}

// ─── Statutes ────────────────────────────────────────────────────────────────

const statuteEntries: SearchEntry[] = [
  {
    id: "stat-574",
    title: "HSC Chapter 574 — Court-Ordered Mental Health Services",
    content: "court ordered mental health services involuntary commitment civil commitment application physician certificate hearing clear and convincing evidence temporary extended inpatient outpatient 574 health safety code",
    citation: "Tex. Health & Safety Code Ch. 574",
    category: "Civil Commitment",
    source: "statute",
    path: "/statutes",
    summary: "Governs involuntary civil commitment. Requires application, physician certificate (exam within 72 hrs), attorney appointment, hearing within 14 days, and clear and convincing evidence. Max 90 days temporary; 12 months extended.",
    definitive: true,
  },
  {
    id: "stat-573",
    title: "HSC Chapter 573 — Emergency Detention",
    content: "emergency detention 48 hours law enforcement officer physician LMHA warrant warrantless substantial risk serious harm mental illness 573 emergency hold crisis",
    citation: "Tex. Health & Safety Code Ch. 573",
    category: "Emergency Detention",
    source: "statute",
    path: "/civil/emergency-detention",
    summary: "Authorizes law enforcement, physicians, and LMHA professionals to detain persons for up to 48 hours without a court order based on mental illness and substantial risk of serious harm.",
    definitive: true,
  },
  {
    id: "stat-574106",
    title: "HSC § 574.106 — Court-Ordered Psychoactive Medication",
    content: "court ordered medication psychoactive medication involuntary medication 574.106 medication order capacity best interest civil mental health",
    citation: "Tex. Health & Safety Code § 574.106",
    category: "Medication Authorization",
    source: "statute",
    path: "/civil/medication",
    summary: "Authorizes a court to order administration of psychoactive medication to an involuntarily committed patient who lacks capacity and refuses medication. Separate hearing required; max 1 year.",
    definitive: true,
  },
  {
    id: "stat-5740345",
    title: "HSC § 574.0345 — Extended Outpatient Commitment (OPC)",
    content: "extended outpatient commitment OPC order protective custody 574.0345 outpatient treatment alternative inpatient",
    citation: "Tex. Health & Safety Code § 574.0345",
    category: "Outpatient Commitment",
    source: "statute",
    path: "/civil/opc",
    summary: "Extended outpatient commitment for persons with history of noncompliance. Requires examination, available outpatient services, and court order. Does not authorize forcible medication absent separate order.",
    definitive: true,
  },
  {
    id: "stat-576",
    title: "HSC Chapter 576 — Patient Rights",
    content: "patient rights dignity respect privacy confidentiality treatment plan refuse medication attorney access mail visitors restraint seclusion grievance 576",
    citation: "Tex. Health & Safety Code Ch. 576",
    category: "Patient Rights",
    source: "statute",
    path: "/rights",
    summary: "Enumerates rights of persons receiving mental health services: dignity, privacy, treatment plan participation, medication refusal, attorney communication, mail, visitors, and freedom from improper restraint.",
    definitive: true,
  },
  {
    id: "stat-611",
    title: "HSC § 611.004 — Mental Health Record Confidentiality",
    content: "confidentiality records mental health records release disclosure consent court order 611 health safety code HIPAA",
    citation: "Tex. Health & Safety Code § 611.004",
    category: "Patient Rights",
    source: "statute",
    path: "/attorney/hipaa",
    summary: "Mental health records are confidential and may not be released without patient written consent or court order. Governs disclosure in Texas mental health proceedings alongside federal HIPAA.",
    definitive: true,
  },
  {
    id: "stat-46b",
    title: "CCP Art. 46B — Competency to Stand Trial",
    content: "competency stand trial incompetent 46B art 46B art. 46B rational understanding proceedings consult counsel restoration inpatient outpatient DSHS state hospital",
    citation: "Tex. Code Crim. Proc. Art. 46B",
    category: "Criminal MH — Competency",
    source: "statute",
    path: "/criminal/competency",
    summary: "Governs incompetency to stand trial. Standard: rational and factual understanding of proceedings; ability to consult with counsel. Finding abates criminal case; restoration ordered (60-day initial). Sell hearing required for involuntary medication.",
    definitive: true,
  },
  {
    id: "stat-46c",
    title: "CCP Art. 46C — Insanity Defense / NGRI",
    content: "insanity defense NGRI not guilty reason insanity 46C art 46C severe mental disease defect did not know wrong affirmative defense Penal Code 8.01",
    citation: "Tex. Code Crim. Proc. Art. 46C; Tex. Penal Code § 8.01",
    category: "Criminal MH — Insanity",
    source: "statute",
    path: "/criminal/insanity",
    summary: "Affirmative defense: at time of offense, severe mental disease or defect caused defendant not to know conduct was wrong. Notice required 20 days before trial. NGRI verdict triggers disposition hearing within 30 days.",
    definitive: true,
  },
  {
    id: "stat-17032",
    title: "CCP Art. 17.032 — Personal Bond for Defendants with Mental Illness",
    content: "personal bond mental illness intellectual disability 17.032 art 17.032 magistrate shall release bond pretrial",
    citation: "Tex. Code Crim. Proc. Art. 17.032",
    category: "Criminal MH — Bonds",
    source: "statute",
    path: "/criminal/bonds",
    summary: "Magistrate SHALL release on personal bond (unless good cause) if: not a danger, not a listed serious offense, examined under Art. 16.22, and mental health treatment available in community.",
    definitive: true,
  },
  {
    id: "stat-1622",
    title: "CCP Art. 16.22 — Magistrate Inquiry into Mental Illness",
    content: "16.22 art 16.22 magistrate inquiry mental illness 72 hours arrest LMHA assessment report pretrial mental health",
    citation: "Tex. Code Crim. Proc. Art. 16.22",
    category: "Criminal MH — Bonds",
    source: "statute",
    path: "/criminal/assessment",
    summary: "Within 72 hours of arrest if magistrate or court has reason to believe defendant has mental illness or ID, requires referral to LMHA for written report. Report used for bond and diversion decisions.",
    definitive: true,
  },
  {
    id: "stat-46b086",
    title: "CCP Art. 46B.086 — Court-Ordered Medication for Competency Restoration",
    content: "46B.086 art 46B.086 involuntary medication competency restoration court ordered medication Sell factors criminal incompetent",
    citation: "Tex. Code Crim. Proc. Art. 46B.086; Sell v. United States, 539 U.S. 166 (2003)",
    category: "Criminal MH — Medication",
    source: "statute",
    path: "/criminal/medication",
    summary: "Court may order involuntary medication to restore competency only after full Sell hearing. All four Sell factors must be proved by clear and convincing evidence. Interlocutory appeal available.",
    definitive: true,
  },
  {
    id: "stat-572",
    title: "HSC Chapter 572 — Voluntary Mental Health Services",
    content: "voluntary admission voluntary commitment 572 health safety code discharge four hours consent inpatient voluntary",
    citation: "Tex. Health & Safety Code Ch. 572",
    category: "Civil Commitment",
    source: "statute",
    path: "/civil/voluntary-admission",
    summary: "Governs voluntary inpatient admissions. Voluntary patient may request discharge; facility must release within 4 hours or initiate involuntary commitment proceedings.",
    definitive: true,
  },
]

// ─── Quick answers ────────────────────────────────────────────────────────────

const quickAnswers: SearchEntry[] = [
  {
    id: "qa-hearing-deadline",
    title: "What is the hearing deadline for a mental health commitment?",
    content: "hearing deadline 14 days application filed mental health commitment court ordered services when is hearing scheduled how long does patient wait",
    citation: "HSC § 574.016",
    category: "Civil Commitment",
    source: "quick-answer",
    path: "/civil/hearings",
    summary: "A hearing on an application for court-ordered mental health services must be held no later than 14 days after the application is filed, unless the court extends for good cause. Missing this deadline is grounds for a motion to dismiss.",
    definitive: true,
  },
  {
    id: "qa-ed-how-long",
    title: "How long can a patient be held on emergency detention?",
    content: "how long emergency detention hold 48 hours maximum ED how many hours detained without court order",
    citation: "HSC § 573.021",
    category: "Emergency Detention",
    source: "quick-answer",
    path: "/civil/emergency-detention",
    summary: "Maximum 48 hours without a court order. The facility must either release the person or file an application for court-ordered services within 48 hours. A physician examination is required within 24 hours of admission.",
    definitive: true,
  },
  {
    id: "qa-competency-standard",
    title: "What is the legal standard for competency to stand trial?",
    content: "legal standard competency stand trial incompetent Art. 46B what must defendant be able to do understand proceedings consult counsel test",
    citation: "Tex. Code Crim. Proc. Art. 46B.003",
    category: "Criminal MH — Competency",
    source: "quick-answer",
    path: "/criminal/competency",
    summary: "A defendant is incompetent if, as a result of mental illness or ID, they lack: (1) sufficient present ability to consult with counsel with reasonable rational understanding, OR (2) rational AND factual understanding of the proceedings. Standard: preponderance of evidence.",
    definitive: true,
  },
  {
    id: "qa-insanity-standard",
    title: "What is the insanity defense standard in Texas?",
    content: "insanity defense standard Texas what must be proved NGRI not guilty reason insanity legal test affirmative defense",
    citation: "Tex. Penal Code § 8.01; Art. 46C CCP",
    category: "Criminal MH — Insanity",
    source: "quick-answer",
    path: "/criminal/insanity",
    summary: "Affirmative defense. Defendant must prove by preponderance that, at time of conduct, they had a severe mental disease or defect AND as a result did not know that conduct was wrong. The 'unable to conform' prong was removed from Texas law.",
    definitive: true,
  },
  {
    id: "qa-sell-factors",
    title: "What are the Sell factors for involuntary medication?",
    content: "Sell factors test involuntary medication competency restoration four factors what must government prove Sell v United States",
    citation: "Sell v. United States, 539 U.S. 166 (2003); Art. 46B.086 CCP",
    category: "Criminal MH — Medication",
    source: "quick-answer",
    path: "/criminal/medication",
    summary: "Government must prove all four by clear and convincing evidence: (1) important governmental interest; (2) medication significantly likely to restore competency; (3) medication unlikely to have side effects interfering with trial participation; (4) no less intrusive alternative available.",
    definitive: true,
  },
  {
    id: "qa-personal-bond-mh",
    title: "When must a magistrate grant a personal bond for a defendant with mental illness?",
    content: "personal bond mental illness magistrate shall release Art. 17.032 when is personal bond required mental health defendant",
    citation: "Tex. Code Crim. Proc. Art. 17.032",
    category: "Criminal MH — Bonds",
    source: "quick-answer",
    path: "/criminal/bonds",
    summary: "Under Art. 17.032(b), the magistrate SHALL release on personal bond (unless good cause) when: (1) not charged with a listed serious offense, (2) not dangerous to community, (3) examined under Art. 16.22, and (4) community treatment is available.",
    definitive: true,
  },
  {
    id: "qa-voluntary-discharge",
    title: "Can a voluntary patient request discharge from a psychiatric facility?",
    content: "voluntary patient discharge request leave hospital how to get out voluntary admission rights",
    citation: "HSC § 572.004",
    category: "Patient Rights",
    source: "quick-answer",
    path: "/civil/voluntary-admission",
    summary: "Yes. A voluntary patient may request discharge in writing at any time. The facility must release the person within 4 hours unless it initiates involuntary commitment proceedings within that period.",
    definitive: true,
  },
  {
    id: "qa-clear-convincing",
    title: "What is the standard of proof for civil commitment in Texas?",
    content: "standard of proof civil commitment clear convincing evidence burden of proof how hard to commit someone",
    citation: "HSC § 574.034",
    category: "Civil Commitment",
    source: "quick-answer",
    path: "/civil/hearings",
    summary: "Clear and convincing evidence — a heightened standard above preponderance but below beyond a reasonable doubt. Required under HSC § 574.034 for all court-ordered inpatient and extended services.",
    definitive: true,
  },
  {
    id: "qa-attorney-appointment",
    title: "When is counsel appointed in a mental health commitment?",
    content: "attorney appointed counsel appointment mental health commitment when is lawyer appointed how does someone get a lawyer",
    citation: "HSC § 574.004",
    category: "Civil Commitment",
    source: "quick-answer",
    path: "/attorney",
    summary: "The court must appoint counsel immediately upon filing of the application, unless the proposed patient retains private counsel. Counsel must be appointed in time to allow adequate hearing preparation — in practice, as soon as the application is filed.",
    definitive: true,
  },
  {
    id: "qa-refuse-medication",
    title: "Can an involuntary patient refuse medication?",
    content: "refuse medication right to refuse involuntary patient committed medication refusal rights",
    citation: "HSC §§ 574.106, 576.025",
    category: "Patient Rights",
    source: "quick-answer",
    path: "/civil/medication",
    summary: "Yes, an involuntary patient generally has the right to refuse medication. However, medication may be ordered by a court under HSC § 574.106 if the patient lacks capacity and medication is in their best interest. Emergency medication without consent is permitted to prevent serious immediate harm.",
    definitive: true,
  },
  {
    id: "qa-what-is-lmha",
    title: "What is an LMHA and what does it do?",
    content: "LMHA local mental health authority what is LMHA role function services emergency detention referral 16.22 assessment competency",
    citation: "Tex. Health & Safety Code Ch. 533",
    category: "Civil Commitment",
    source: "quick-answer",
    path: "/statewide",
    summary: "A Local Mental Health Authority (LMHA) is a regional entity designated by DSHS to coordinate mental health services for a geographic area. LMHAs handle crisis services, emergency detention referrals, Art. 16.22 assessments, and competency coordination. Each Texas county is served by an LMHA.",
    definitive: true,
  },
  {
    id: "qa-opc-force-medication",
    title: "Does an OPC order authorize forced medication?",
    content: "OPC outpatient commitment force medication can they force medication on outpatient order protective custody",
    citation: "HSC § 574.0345",
    category: "Outpatient Commitment",
    source: "quick-answer",
    path: "/civil/opc",
    summary: "No. An OPC (extended outpatient commitment) order does not by itself authorize forcible medication. A separate court order under HSC § 574.106 is required to administer medication over objection.",
    definitive: true,
  },
  {
    id: "qa-ngri-disposition",
    title: "What happens after a verdict of Not Guilty by Reason of Insanity?",
    content: "NGRI verdict what happens after not guilty reason insanity disposition hearing release commitment supervision",
    citation: "Tex. Code Crim. Proc. Art. 46C.251–.258",
    category: "Criminal MH — Insanity",
    source: "quick-answer",
    path: "/criminal/insanity",
    summary: "After an NGRI verdict, the court holds a disposition hearing within 30 days. Options: (1) inpatient commitment if currently dangerous (Ch. 574 standards), (2) outpatient supervision, or (3) release. Annual reviews required. Victim notice provisions apply.",
    definitive: true,
  },
  {
    id: "qa-competency-restoration-max",
    title: "What is the maximum restoration period for competency?",
    content: "maximum restoration period how long competency restoration 46B inpatient DSHS state hospital time limit",
    citation: "Tex. Code Crim. Proc. Art. 46B.073",
    category: "Criminal MH — Competency",
    source: "quick-answer",
    path: "/criminal/competency",
    summary: "For felonies: initial 60 days, extendable up to 120 additional days (total max ~180 days inpatient). For Class A misdemeanors: 60 days max. For Class B misdemeanors: 60 days max. If not restored, court may consider civil commitment or dismiss charges.",
    definitive: true,
  },
  {
    id: "qa-art1622-timeline",
    title: "What triggers an Art. 16.22 mental health assessment?",
    content: "Art. 16.22 what triggers assessment when magistrate must inquire mental illness intellectual disability 72 hours arrest",
    citation: "Tex. Code Crim. Proc. Art. 16.22",
    category: "Criminal MH — Bonds",
    source: "quick-answer",
    path: "/criminal/assessment",
    summary: "Within 72 hours of commitment to jail, if the magistrate or court has credible reason to believe a defendant has mental illness or ID, the magistrate must order an LMHA written assessment. The report must be submitted within 30 days (96 hours for felonies where practicable).",
    definitive: true,
  },
]

// ─── Procedure summaries ──────────────────────────────────────────────────────

const procedureEntries: SearchEntry[] = [
  {
    id: "proc-ed-steps",
    title: "Emergency Detention — Step-by-Step Process",
    content: "emergency detention process steps how does emergency detention work initiation transportation intake 48 hour physician examination application filed",
    citation: "HSC Ch. 573",
    category: "Emergency Detention",
    source: "procedure",
    path: "/civil/emergency-detention",
    summary: "Step 1: Officer/physician/LMHA initiates detention. Step 2: Transport to appropriate facility. Step 3: Facility notifies of rights, physician exam within 24 hrs. Step 4: Within 48 hrs — release or file Ch. 574 application. Step 5: If application filed, Ch. 574 hearing process begins.",
    definitive: true,
  },
  {
    id: "proc-commitment-steps",
    title: "Civil Commitment — From Application to Hearing",
    content: "civil commitment process steps from application to hearing how does commitment work timeline procedure",
    citation: "HSC Ch. 574",
    category: "Civil Commitment",
    source: "procedure",
    path: "/civil/involuntary-commitment",
    summary: "Step 1: Application filed with court. Step 2: Physician certificates attached. Step 3: Attorney appointed; rights notice given within 3 days. Step 4: Court orders examination. Step 5: Hearing within 14 days. Step 6: If committed — placement at appropriate facility for ≤90 days.",
    definitive: true,
  },
  {
    id: "proc-competency-steps",
    title: "Competency — From Referral to Restoration",
    content: "competency process steps referral examination hearing restoration competency to stand trial 46B process",
    citation: "Tex. Code Crim. Proc. Art. 46B",
    category: "Criminal MH — Competency",
    source: "procedure",
    path: "/criminal/competency",
    summary: "Step 1: Counsel files motion for examination. Step 2: Court orders competency evaluation. Step 3: Competency hearing (preponderance standard). Step 4: If incompetent — criminal case abated. Step 5: Restoration order (inpatient/outpatient/jail-based). Step 6: Status hearings; Step 7: Restoration report; Step 8: Return to court or charges may be dismissed.",
    definitive: true,
  },
  {
    id: "proc-insanity-steps",
    title: "Insanity Defense — Procedure from Notice to Disposition",
    content: "insanity defense procedure steps from notice to trial NGRI 46C process notice examination trial disposition",
    citation: "Tex. Code Crim. Proc. Art. 46C",
    category: "Criminal MH — Insanity",
    source: "procedure",
    path: "/criminal/insanity",
    summary: "Step 1: File notice of insanity defense ≥20 days before trial. Step 2: Court orders sanity evaluation. Step 3: Trial — defendant bears burden by preponderance. Step 4: If NGRI — disposition hearing within 30 days. Step 5: Inpatient, outpatient, or release. Step 6: Annual review.",
    definitive: true,
  },
  {
    id: "proc-opc",
    title: "Outpatient Commitment (OPC) — Process",
    content: "OPC outpatient commitment process steps application examination hearing order conditions monitoring",
    citation: "HSC § 574.0345",
    category: "Outpatient Commitment",
    source: "procedure",
    path: "/civil/opc",
    summary: "Step 1: Application filed (similar to inpatient). Step 2: Physician examination (OPC-specific criteria). Step 3: Hearing within 14 days. Step 4: Order specifies services and duration (≤90 days initial). Step 5: Monitoring by LMHA; Step 6: Renewal hearing before expiration if continued services needed.",
    definitive: true,
  },
  {
    id: "proc-warrant",
    title: "Mental Health Warrant — Procedure",
    content: "mental health warrant how to get warrant application magistrate emergency detention warrant warrantless 573.011",
    citation: "HSC § 573.011",
    category: "Emergency Detention",
    source: "procedure",
    path: "/civil/warrants",
    summary: "Any adult may apply for a mental health warrant. The magistrate reviews the application and may issue a warrant if there is reasonable cause to believe the person has mental illness and poses substantial risk of serious harm. Warrant authorizes law enforcement to apprehend and transport the person to a mental health facility.",
    definitive: true,
  },
]

// ─── County contacts summary ──────────────────────────────────────────────────

const countyEntries: SearchEntry[] = [
  {
    id: "county-dallas",
    title: "Dallas County — Mental Health Courts and Resources",
    content: "Dallas County mental health court probate court DCCMHC Metrocare NorthSTAR Parkland crisis SET team Social Enrichment Treatment Dallas",
    citation: "TMHL Navigator — Dallas County (Verified)",
    category: "County — Dallas",
    source: "county-procedure",
    path: "/dallas",
    summary: "Dallas has Probate Courts 1 & 2 (civil commitment), Social Enrichment Treatment (SET) felony MH court, Misdemeanor MH Court, Metrocare (LMHA/NorthSTAR), and Parkland crisis services. Full verified profile available.",
    definitive: false,
  },
  {
    id: "county-harris",
    title: "Harris County — Mental Health Courts and Resources",
    content: "Harris County mental health court probate court 3 Harris Center HCPC Houston psychiatric center MHMR crisis emergency detention",
    citation: "TMHL Navigator — Harris County (Verified)",
    category: "County — Harris",
    source: "county-procedure",
    path: "/harris",
    summary: "Harris County has Probate Court No. 3 (mental health division), Harris Center for MH and IDD (LMHA), Harris County Psychiatric Center (HCPC/UTHealth), and County Attorney handles civil commitment. Full verified profile available.",
    definitive: false,
  },
  {
    id: "county-tarrant",
    title: "Tarrant County — Priority Stub Profile",
    content: "Tarrant County Fort Worth mental health MHMR Tarrant JPS Health Network probate court priority stub unverified",
    citation: "TMHL Navigator — Tarrant County (Priority Stub — Unverified Draft)",
    category: "County — Tarrant",
    source: "county-procedure",
    path: "/statewide/tarrant",
    summary: "Tarrant County (Fort Worth) has MHMR of Tarrant County (LMHA) and JPS Health Network. Priority stub profile — all data unverified draft. Confirm all contacts with Tarrant County officials before professional reliance.",
    definitive: false,
  },
  {
    id: "county-directory",
    title: "Find Any Texas County — LMHA, Courts, Crisis",
    content: "find county Texas LMHA court crisis line resources 254 counties statewide directory how to find mental health resources Texas county",
    citation: "TMHL Navigator — County Directory + Official Fallbacks",
    category: "County — Statewide",
    source: "county-procedure",
    path: "/statewide/counties",
    summary: "All 254 Texas counties are indexed. For unverified counties: (1) DSHS LMHA directory at hhs.texas.gov, (2) OCA mental health courts at txcourts.gov, (3) Texas 211 for crisis referral. Dallas and Harris have full verified profiles.",
    definitive: false,
  },
]

// ─── Document catalog entries (abbreviated) ──────────────────────────────────

const documentEntries: SearchEntry[] = DOCUMENT_CATALOG.map((doc) => ({
  id: `doc-${doc.id}`,
  title: doc.title,
  content: [doc.title, doc.subtitle, doc.description, doc.statute, ...(doc.tags ?? [])].filter(Boolean).join(" ").toLowerCase(),
  citation: doc.statute ?? `TMHL Document: ${doc.title}`,
  category: doc.category,
  source: (doc.type === "reference" ? "document-reference" : "document-template") as ContentSource,
  path: doc.type === "official-link" && doc.officialUrl ? doc.officialUrl : `/documents/${doc.id}`,
  summary: doc.description,
  definitive: false,
}))

// ─── Patient rights ───────────────────────────────────────────────────────────

const rightsEntries: SearchEntry[] = [
  {
    id: "rights-records-access",
    title: "Patient Right to Access Own Mental Health Records",
    content: "patient right access own records mental health records see copy records 611.0045 health safety code",
    citation: "HSC § 611.0045",
    category: "Patient Rights",
    source: "patient-rights",
    path: "/rights",
    summary: "A patient generally has the right to see and copy their own mental health records under HSC § 611.0045, with limited exceptions (risk of harm to patient or others). The treating professional may deny access if disclosure would be detrimental to patient's physical, mental, or emotional health.",
    definitive: true,
  },
  {
    id: "rights-confidentiality",
    title: "Who Can Access Mental Health Records Without Consent?",
    content: "who can access mental health records without consent law enforcement police records subpoena court order exceptions 611",
    citation: "HSC § 611.004; 45 C.F.R. § 164.512",
    category: "Patient Rights",
    source: "patient-rights",
    path: "/attorney/hipaa",
    summary: "Records are confidential and generally cannot be released without written consent. Exceptions: court order, medical emergency, state/federal law requirement. Law enforcement generally cannot access mental health records without patient consent or court order. HIPAA applies to covered entities.",
    definitive: true,
  },
  {
    id: "rights-refuse-treatment",
    title: "Right to Refuse Treatment and Medication",
    content: "right refuse treatment medication involuntary patient can patient refuse medication committed",
    citation: "HSC §§ 574.106, 576.025",
    category: "Patient Rights",
    source: "patient-rights",
    path: "/civil/medication",
    summary: "Voluntary patients may refuse any treatment. Involuntary patients retain the right to refuse medication absent a court order. Medication order under § 574.106 requires a separate capacity hearing and best-interest finding. Emergency medication (without consent) is permitted only to prevent immediate serious harm.",
    definitive: true,
  },
]

// ─── Unified index ────────────────────────────────────────────────────────────

export const SEARCH_INDEX: SearchEntry[] = [
  ...quickAnswers,
  ...statuteEntries,
  ...procedureEntries,
  ...countyEntries,
  ...rightsEntries,
  ...documentEntries,
]

// ─── Quick topic chips ────────────────────────────────────────────────────────

export interface QuickTopic {
  label: string
  query: string
  icon: string
}

export const QUICK_TOPICS: QuickTopic[] = [
  { label: "Hearing deadlines", query: "hearing deadline 14 days", icon: "⏰" },
  { label: "Emergency detention", query: "emergency detention 48 hours", icon: "🚨" },
  { label: "Competency standard", query: "competency stand trial standard 46B", icon: "⚖️" },
  { label: "Insanity defense", query: "insanity defense NGRI standard", icon: "🧠" },
  { label: "Personal bond MH", query: "personal bond mental illness 17.032", icon: "🔓" },
  { label: "Sell factors", query: "Sell factors involuntary medication", icon: "💊" },
  { label: "Patient rights", query: "patient rights refuse medication records", icon: "📋" },
  { label: "LMHA role", query: "LMHA local mental health authority what is", icon: "🏥" },
  { label: "OPC / outpatient", query: "OPC outpatient commitment 574.0345", icon: "🏠" },
  { label: "Record confidentiality", query: "mental health records confidentiality access", icon: "🔒" },
  { label: "Dallas County", query: "Dallas County mental health court resources", icon: "📍" },
  { label: "Harris County", query: "Harris County mental health court HCPC", icon: "📍" },
]
