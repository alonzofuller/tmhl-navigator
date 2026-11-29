/**
 * Criminal Mental Health data for TMHL Navigator — Phase 8
 * Sources: Texas Code of Criminal Procedure (CCP) Art. 46B, 46C, 17.032;
 *          Texas Health & Safety Code Ch. 574 (criminal medication context);
 *          TDCJ/DSHS restoration programs.
 * All content is DRAFT — unverified draft for attorney review before professional reliance.
 * No patient identifiers. isPHI: false.
 */

export type ReviewStatus = "reviewed" | "draft" | "pending-review" | "stub"

// ─── Competency (Art. 46B CCP) ───────────────────────────────────────────────

export interface CompetencyStep {
  step: number
  title: string
  authority: string
  description: string
  timeline?: string
  notes?: string
}

export const COMPETENCY_STEPS: CompetencyStep[] = [
  {
    step: 1,
    title: "Issue Raised",
    authority: "Art. 46B.004 CCP",
    description:
      "Any party or the court may suggest incompetency at any time during criminal proceedings. The suggestion may be oral or written. The court must conduct an informal inquiry if there is a bona fide doubt as to the defendant's competency.",
    notes: "Defense counsel has an independent duty to raise competency when there is a bona fide doubt — failure may constitute ineffective assistance.",
  },
  {
    step: 2,
    title: "Informal Inquiry",
    authority: "Art. 46B.004(c) CCP",
    description:
      "The court conducts an informal inquiry to determine whether there is evidence to support a finding of incompetency. If the court finds evidence of incompetency, it must order an examination.",
    timeline: "No statutory deadline; should be prompt once suggested",
  },
  {
    step: 3,
    title: "Examination Ordered",
    authority: "Art. 46B.021 CCP",
    description:
      "The court appoints one or more disinterested experts to examine the defendant and report on competency and, if relevant, sanity. The expert must be a psychiatrist or licensed psychologist with specific training.",
    timeline: "Report due within 30 days of appointment (Art. 46B.025)",
    notes: "Expert must examine defendant in person; report must address functional criteria, not diagnosis alone.",
  },
  {
    step: 4,
    title: "Competency Hearing",
    authority: "Art. 46B.051–.060 CCP",
    description:
      "If the examination suggests incompetency, the court holds a hearing. Either party may demand a jury trial. The burden is on the defendant by a preponderance of the evidence. Expert report is not conclusive.",
    timeline: "Within 20 days of receipt of expert report if no jury requested; within 20 days if jury demanded",
    notes: "Criminal proceedings are suspended upon filing of motion to determine competency.",
  },
  {
    step: 5,
    title: "Finding: Competent",
    authority: "Art. 46B.051 CCP",
    description:
      "If the defendant is found competent, criminal proceedings resume from where they were suspended. The finding may be appealed.",
  },
  {
    step: 6,
    title: "Finding: Incompetent — Restoration Ordered",
    authority: "Art. 46B.071–.102 CCP",
    description:
      "If incompetent, the court commits the defendant to a mental health facility or orders outpatient restoration depending on the charge and risk level. The court must weigh the least restrictive setting consistent with public safety.",
    timeline: "Inpatient: up to 60 days (misdemeanor) or 120 days (felony) initial; may be extended",
    notes: "DSHS coordinates placement; jail-based restoration may be ordered in some cases under Art. 46B.090.",
  },
  {
    step: 7,
    title: "Restoration Period & Report",
    authority: "Art. 46B.079–.080 CCP",
    description:
      "The treating facility reports to the court on restoration status at least 15 days before the commitment period expires. If restored, defendant is returned for trial. If not restored, the court may extend, dismiss, or pursue civil commitment.",
    timeline: "Report due 15 days before end of commitment period",
  },
  {
    step: 8,
    title: "If Restoration Fails",
    authority: "Art. 46B.084 CCP",
    description:
      "If the defendant cannot be restored within statutory limits, the court may dismiss the criminal case with or without prejudice, or initiate civil commitment proceedings under Ch. 574 HSC or Ch. 46C CCP (if the offense involved violence).",
    notes: "Dismissal without prejudice preserves the ability to re-file if the defendant is later restored.",
  },
]

// ─── Insanity / NGRI (Art. 46C CCP) ─────────────────────────────────────────

export interface InsanityElement {
  element: string
  description: string
  authority?: string
}

export const INSANITY_ELEMENTS: InsanityElement[] = [
  {
    element: "Mental Disease or Defect",
    description:
      "The defendant must have had a severe mental disease or defect at the time of the offense. Personality disorders, antisocial personality, and voluntary intoxication are excluded.",
    authority: "Art. 46C.153 CCP; Penal Code § 8.01",
  },
  {
    element: "Causation at Time of Offense",
    description:
      "The mental disease or defect must have existed at the time the alleged offense was committed — not merely before or after.",
    authority: "Penal Code § 8.01(a)",
  },
  {
    element: "Did Not Know Conduct Was Wrong",
    description:
      "As a result of the disease or defect, the defendant did not know that the conduct charged was wrong. Texas uses a cognitive test only — no volitional (irresistible impulse) prong.",
    authority: "Penal Code § 8.01(a); Ruffin v. State (Tex. Crim. App.)",
  },
  {
    element: "Burden of Proof",
    description:
      "The defendant must prove insanity by a preponderance of the evidence. The state does not bear the burden of disproving insanity.",
    authority: "Art. 46C.153 CCP",
  },
]

export const NGRI_DISPOSITIONS = [
  {
    disposition: "Maximum Security Facility (DSHS)",
    trigger: "Offense involved violence, threat of violence, or sexual misconduct",
    authority: "Art. 46C.251 CCP",
    duration: "90 days initial; then periodic review; up to the maximum term of imprisonment for the offense",
    notes: "Court retains jurisdiction during commitment period.",
  },
  {
    disposition: "Non-maximum security inpatient",
    trigger: "Less serious offenses; court discretion",
    authority: "Art. 46C.252 CCP",
    duration: "Same annual review; up to maximum term",
  },
  {
    disposition: "Outpatient/Conditional Release",
    trigger: "Court finds outpatient treatment sufficient; must pose no substantial risk",
    authority: "Art. 46C.261 CCP",
    duration: "Annual review; may be revoked if conditions violated",
  },
  {
    disposition: "Acquittal / Release",
    trigger: "Court finds defendant not dangerous and not in need of hospitalization",
    authority: "Art. 46C.254 CCP",
    duration: "Unconditional — no commitment ordered",
    notes: "Rare; courts almost always order some period of monitoring after NGRI verdict.",
  },
]

// ─── Mental Health Bonds (Art. 17.032 CCP) ───────────────────────────────────

export interface BondProvision {
  provision: string
  authority: string
  description: string
  timeline?: string
  notes?: string
}

export const BOND_PROVISIONS: BondProvision[] = [
  {
    provision: "Presumption of Personal Bond — MH",
    authority: "Art. 17.032 CCP",
    description:
      "A defendant charged with a Class B misdemeanor or higher who is receiving mental health services or who has been determined to have a mental illness must be released on personal bond unless a danger to themselves or others. Applies in both pre-trial and post-conviction contexts.",
    notes: "The court may require mental health treatment as a bond condition; it may not use the bond as a de facto commitment order.",
  },
  {
    provision: "Mental Health Conditions of Bond",
    authority: "Art. 17.49 CCP",
    description:
      "A court may impose conditions requiring the defendant to submit to mental health treatment, take prescribed medication, attend outpatient services, or submit to monitoring as a condition of bond.",
    notes: "Conditions must be reasonably related to the offense; court must consider least restrictive option.",
  },
  {
    provision: "Magistrate's Order for Emergency Protection",
    authority: "Art. 17.292 CCP",
    description:
      "A magistrate may issue an emergency protective order at an initial appearance if the alleged offense involved violence; this may intersect with mental health conditions and must be coordinated with any MH service plan.",
  },
  {
    provision: "Restoration to Competency on Bond",
    authority: "Art. 46B.072 CCP",
    description:
      "For defendants found incompetent whose offense is a misdemeanor or non-violent felony, the court may order outpatient competency restoration as a bond condition rather than inpatient commitment.",
    notes: "Requires a mental health facility willing to accept the defendant and confirm outpatient services are available.",
  },
  {
    provision: "Release to Mental Health Facility",
    authority: "Art. 16.22 CCP",
    description:
      "A magistrate who has reason to believe a defendant has a mental illness or intellectual disability must conduct an inquiry within 72 hours and report to the court. This can trigger referral to mental health treatment as an alternative to detention.",
    timeline: "72 hours from arrest for inquiry; report to court",
  },
]

// ─── Diversion Programs ───────────────────────────────────────────────────────

export interface DiversionProgram {
  name: string
  authority: string
  eligibility: string[]
  exclusions: string[]
  outcome: string
  notes?: string
}

export const DIVERSION_PROGRAMS: DiversionProgram[] = [
  {
    name: "Pre-Trial Intervention (PTI) / Deferred Prosecution",
    authority: "Art. 102.012 CCP; county DA discretion",
    eligibility: [
      "First-time or limited criminal history",
      "Mental illness or intellectual disability documented",
      "Charged with misdemeanor or non-violent felony",
      "Willingness to participate in treatment",
    ],
    exclusions: ["Serious violent offenses", "Sexual offenses", "Prior PTI participation (usually)"],
    outcome: "Charges dismissed upon successful completion of treatment plan",
    notes: "Terms and availability vary by county and DA's office. No statewide statutory right to PTI.",
  },
  {
    name: "Mental Health Court (Specialty Court)",
    authority: "Gov't Code Ch. 125; county enabling order",
    eligibility: [
      "Diagnosed mental illness (Axis I typically required)",
      "Charged with qualifying offense (varies by court)",
      "Voluntary agreement to participate",
      "Jurisdictional requirements met",
    ],
    exclusions: ["Violent offenses (varies by court)", "Sex offenses", "Prior felony convictions (varies)"],
    outcome: "Graduated supervision; possible dismissal, deferred adjudication, or probation with mental health conditions",
    notes: "Mental health courts exist in Dallas (SET, Misdemeanor MH Court), Harris, Travis, Bexar, and other counties. Each court has local eligibility criteria.",
  },
  {
    name: "Crisis Intervention Team (CIT) Pre-Arrest Diversion",
    authority: "Local law enforcement policy; Art. 16.22 CCP",
    eligibility: [
      "Contact with law enforcement during mental health crisis",
      "No immediate violence or serious threat",
      "Willing to accept voluntary transport",
    ],
    exclusions: ["Active violent offense", "Outstanding warrant (officer discretion)"],
    outcome: "Transport to crisis center or psychiatric facility instead of arrest; no criminal charge filed",
    notes: "CIT diversion is a law enforcement decision, not a legal right. Outcomes vary significantly by officer training and availability of crisis resources.",
  },
  {
    name: "Competency Diversion (Art. 46B outpatient)",
    authority: "Art. 46B.072 CCP",
    eligibility: [
      "Found incompetent to stand trial",
      "Charged with misdemeanor or non-violent felony",
      "Mental health facility willing to accept outpatient",
    ],
    exclusions: ["Violent felonies (inpatient restoration required)", "No available outpatient program"],
    outcome: "Outpatient competency restoration; if restored, trial proceeds; if not, dismissal or civil commitment",
  },
  {
    name: "Jail Diversion / Assessment Programs",
    authority: "Local county programs; DSHS grant funding",
    eligibility: ["In custody pending trial", "Mental health screening positive", "County program available"],
    exclusions: ["Varies by county program"],
    outcome: "Mental health assessment, referral to treatment, possible release to community services",
    notes: "Dallas: Crisis Services Project, Dallas Deflects. Harris: Harris Center MHMR liaison. See county-specific pages for local programs.",
  },
]

// ─── Criminal Medication (Art. 46B / HSC context) ────────────────────────────

export interface CriminalMedicationAuthority {
  context: string
  authority: string
  standard: string
  procedure: string
  notes?: string
}

export const CRIMINAL_MEDICATION_AUTHORITIES: CriminalMedicationAuthority[] = [
  {
    context: "Medication to Restore Competency",
    authority: "Sell v. United States, 539 U.S. 166 (2003); Art. 46B CCP",
    standard:
      "Court must find: (1) important government interest; (2) medication will significantly further that interest; (3) medication is necessary; (4) administration is medically appropriate.",
    procedure:
      "Defendant has right to hearing before involuntary medication for competency restoration. Expert testimony required. Order must be tailored to least intrusive effective treatment.",
    notes: "Sell applies when the government seeks to medicate solely to restore competency for trial, not when medication is independently justified for the defendant's own medical interest.",
  },
  {
    context: "Medication During Restoration Commitment",
    authority: "Art. 46B.086 CCP; HSC Ch. 574",
    standard:
      "Facility may administer medication per standard treatment protocols. If defendant refuses, an administrative or judicial hearing may be required depending on facility type.",
    procedure:
      "DSHS facility: administrative hearing process. County jail: requires court order under Art. 46B.086. Outpatient: medication conditions may be part of bond/treatment plan.",
    notes: "Counsel should monitor medication decisions during restoration; involuntary medication orders are separately appealable.",
  },
  {
    context: "Medication as Condition of Bond/Probation",
    authority: "Art. 17.49 CCP; CCP Art. 42A.301",
    standard: "Medication condition must be reasonably related to the offense or to public safety.",
    procedure:
      "Presented at bond hearing or probation modification. Defendant must have access to medication; court may order county mental health authority to coordinate.",
    notes: "Forcing medication as a probation condition for indefinite periods may raise constitutional concerns — counsel should evaluate each case.",
  },
  {
    context: "Medication Affecting NGRI Disposition",
    authority: "Art. 46C.261 CCP; HSC Ch. 574",
    standard:
      "Post-NGRI commitment: facility determines medication regimen. If outpatient release, court may impose medication compliance as a condition of conditional release.",
    procedure: "Annual review must address medication compliance and its effect on risk level for release decisions.",
  },
]

export const CRIMINAL_MH_STATUS: ReviewStatus = "draft"
