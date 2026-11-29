import type { Statute } from "../../types"

export const STATUTES: Statute[] = [
  // ── CHAPTER 572 — VOLUNTARY ADMISSION ────────────────────────────────────
  {
    id: "STAT-HSC-572-001", citation: "Tex. Health & Safety Code § 572.001",
    shortTitle: "Voluntary Admission — Definitions",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.572.htm",
    plainLanguageSummary: "Defines terms applicable to voluntary mental health admissions, including 'facility' and 'voluntary patient'.",
    sourceId: "SRC-TLO-HSC-572", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-001", "PROC-002"], relatedStatuteIds: ["STAT-HSC-572-002"],
  },
  {
    id: "STAT-HSC-572-002", citation: "Tex. Health & Safety Code § 572.002",
    shortTitle: "Voluntary Admission — Application",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.572.htm",
    plainLanguageSummary: "An adult may apply for voluntary admission to a mental health facility. The application must state that the person is seeking treatment of their own free will.",
    sourceId: "SRC-TLO-HSC-572", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-001"], relatedStatuteIds: ["STAT-HSC-572-004"],
  },
  {
    id: "STAT-HSC-572-004", citation: "Tex. Health & Safety Code § 572.004",
    shortTitle: "Right to Refuse and Discharge",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.572.htm",
    plainLanguageSummary: "A voluntary patient has the right to request discharge at any time. The facility must release the patient within 4 hours of the request or initiate emergency detention procedures.",
    sourceId: "SRC-TLO-HSC-572", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-001", "PROC-002"], relatedStatuteIds: ["STAT-HSC-573-001"],
  },
  // ── CHAPTER 573 — EMERGENCY DETENTION ────────────────────────────────────
  {
    id: "STAT-HSC-573-001", citation: "Tex. Health & Safety Code § 573.001",
    shortTitle: "Emergency Detention Without Warrant — Peace Officer",
    domain: "emergency-detention", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.573.htm",
    plainLanguageSummary: "A peace officer may take a person into custody without a warrant if the officer has reason to believe the person has a mental illness, is a danger to self or others, and cannot be safely served without detention.",
    sourceId: "SRC-TLO-HSC-573", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-003"], relatedStatuteIds: ["STAT-HSC-573-002", "STAT-HSC-573-011"],
  },
  {
    id: "STAT-HSC-573-002", citation: "Tex. Health & Safety Code § 573.002",
    shortTitle: "Peace Officer's Written Report",
    domain: "emergency-detention", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.573.htm",
    plainLanguageSummary: "A peace officer who takes a person into custody under § 573.001 must immediately file a written report describing the circumstances of the detention.",
    sourceId: "SRC-TLO-HSC-573", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-003"], relatedStatuteIds: ["STAT-HSC-573-001"],
  },
  {
    id: "STAT-HSC-573-011", citation: "Tex. Health & Safety Code § 573.011",
    shortTitle: "Application for Emergency Detention — Any Adult",
    domain: "emergency-detention", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.573.htm",
    plainLanguageSummary: "Any adult may file a sworn application with a magistrate for emergency detention. The application must allege the three statutory criteria: mental illness, imminent danger, and no less restrictive alternative available.",
    sourceId: "SRC-TLO-HSC-573", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-004"], relatedStatuteIds: ["STAT-HSC-573-012"],
  },
  {
    id: "STAT-HSC-573-012", citation: "Tex. Health & Safety Code § 573.012",
    shortTitle: "Warrant for Emergency Detention",
    domain: "emergency-detention", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.573.htm",
    plainLanguageSummary: "A magistrate may issue a warrant authorizing a peace officer to apprehend and transport a person for emergency detention after reviewing a sworn application under § 573.011.",
    sourceId: "SRC-TLO-HSC-573", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-004", "PROC-005"], relatedStatuteIds: ["STAT-HSC-573-011"],
  },
  {
    id: "STAT-HSC-573-021", citation: "Tex. Health & Safety Code § 573.021",
    shortTitle: "Examination After Emergency Detention",
    domain: "emergency-detention", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.573.htm",
    plainLanguageSummary: "A physician must examine the person promptly after arrival at the facility. If criteria are not met, the person must be released. The detention may not exceed 48 hours without a court order.",
    sourceId: "SRC-TLO-HSC-573", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-003"], relatedStatuteIds: ["STAT-HSC-574-001"],
  },
  // ── CHAPTER 574 — COURT-ORDERED SERVICES ─────────────────────────────────
  {
    id: "STAT-HSC-574-001", citation: "Tex. Health & Safety Code § 574.001",
    shortTitle: "Application for Court-Ordered Services",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "An adult or the county or district attorney may file a sworn application for court-ordered mental health services. The application must be supported by two certificates of medical examination.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-010"], relatedStatuteIds: ["STAT-HSC-574-003", "STAT-HSC-574-011"],
  },
  {
    id: "STAT-HSC-574-003", citation: "Tex. Health & Safety Code § 574.003",
    shortTitle: "Right to Counsel for Proposed Patient",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "A proposed patient has the right to be represented by counsel. The court must appoint an attorney if the proposed patient does not have one. Under § 574.003(c), the proposed patient's attorney is entitled to access relevant records.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-010", "PROC-016", "PROC-017"], relatedStatuteIds: ["STAT-HSC-574-001"],
  },
  {
    id: "STAT-HSC-574-011", citation: "Tex. Health & Safety Code § 574.011",
    shortTitle: "Certificate of Medical Examination",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "Each physician who files a certificate must have personally examined the proposed patient within 72 hours before the application and must certify that they found the person to meet commitment criteria.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-010"], relatedStatuteIds: ["STAT-HSC-574-001"],
  },
  {
    id: "STAT-HSC-574-021", citation: "Tex. Health & Safety Code § 574.021",
    shortTitle: "Order of Protective Custody",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "After an application is filed, the court may issue an order of protective custody (OPC) if it finds probable cause to believe the proposed patient meets commitment criteria and presents a substantial risk of serious harm.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-011"], relatedStatuteIds: ["STAT-HSC-574-022", "STAT-HSC-574-025"],
  },
  {
    id: "STAT-HSC-574-022", citation: "Tex. Health & Safety Code § 574.022",
    shortTitle: "Requirements for OPC",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "An OPC may be issued ex parte. The court must find both probable cause for commitment criteria AND that the proposed patient presents a substantial risk of serious harm to self or others if not immediately detained.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-011"], relatedStatuteIds: ["STAT-HSC-574-021"],
  },
  {
    id: "STAT-HSC-574-025", citation: "Tex. Health & Safety Code § 574.025",
    shortTitle: "Probable Cause Hearing — 72-Hour Requirement",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "A probable cause hearing must be held within 72 hours of the issuance of an OPC (excluding Sundays and legal holidays). The proposed patient must be present unless good cause is shown. The 72-hour period may be extended with the consent of the proposed patient's attorney.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-012"], relatedStatuteIds: ["STAT-HSC-574-021", "STAT-HSC-574-031"],
  },
  {
    id: "STAT-HSC-574-031", citation: "Tex. Health & Safety Code § 574.031",
    shortTitle: "Commitment Hearing — Scheduling",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "A hearing on the application for court-ordered mental health services must be held no later than 14 days after the probable cause hearing unless continued for good cause.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-013"], relatedStatuteIds: ["STAT-HSC-574-034"],
  },
  {
    id: "STAT-HSC-574-034", citation: "Tex. Health & Safety Code § 574.034",
    shortTitle: "Order for Temporary Inpatient Services",
    domain: "civil-commitment", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.574.htm",
    plainLanguageSummary: "The court may order temporary inpatient mental health services for up to 90 days if it finds by clear and convincing evidence that the person is mentally ill and meets one of the commitment criteria. The person has the right to a jury trial.",
    sourceId: "SRC-TLO-HSC-574", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-013"], relatedStatuteIds: ["STAT-HSC-574-031"],
  },
  // ── CRIMINAL — ART. 46B ───────────────────────────────────────────────────
  {
    id: "STAT-TCCP-46B-004", citation: "Tex. Code Crim. Proc. Art. 46B.004",
    shortTitle: "Raising the Issue of Incompetency",
    domain: "competency", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.46B.htm",
    plainLanguageSummary: "Either party or the court may raise the issue of the defendant's incompetency to stand trial. The issue may be raised at any time during the proceeding.",
    sourceId: "SRC-TCCP-ART46B", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-044"], relatedStatuteIds: ["STAT-TCCP-46B-021"],
  },
  {
    id: "STAT-TCCP-46B-021", citation: "Tex. Code Crim. Proc. Art. 46B.021",
    shortTitle: "Appointment of Expert — Competency Evaluation",
    domain: "competency", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.46B.htm",
    plainLanguageSummary: "If the issue of incompetency is raised, the court shall appoint one or more experts to examine the defendant and report to the court on competency to stand trial.",
    sourceId: "SRC-TCCP-ART46B", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-044"], relatedStatuteIds: ["STAT-TCCP-46B-022", "STAT-TCCP-46B-051"],
  },
  {
    id: "STAT-TCCP-46B-051", citation: "Tex. Code Crim. Proc. Art. 46B.051",
    shortTitle: "Competency Determination — Hearing and Standard",
    domain: "competency", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.46B.htm",
    plainLanguageSummary: "The issue of incompetency must be determined by the court, unless a party demands a jury determination. The standard is whether, by a preponderance of evidence, the defendant is incompetent to stand trial.",
    sourceId: "SRC-TCCP-ART46B", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-045"], relatedStatuteIds: ["STAT-TCCP-46B-021"],
  },
  // ── BOND / PRETRIAL ───────────────────────────────────────────────────────
  {
    id: "STAT-TCCP-16-022", citation: "Tex. Code Crim. Proc. Art. 16.22",
    shortTitle: "Early Identification of Mental Illness or Intellectual Disability",
    domain: "criminal-mh", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.16.htm",
    plainLanguageSummary: "Requires a peace officer who arrests a person and has cause to believe the person has mental illness or intellectual disability to report this to the magistrate at the time of magistrate review.",
    sourceId: "SRC-TCCP-ART16", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-041"], relatedStatuteIds: ["STAT-TCCP-17-032"],
  },
  {
    id: "STAT-TCCP-17-032", citation: "Tex. Code Crim. Proc. Art. 17.032",
    shortTitle: "Mental Health Personal Bond",
    domain: "criminal-mh", jurisdiction: ["statewide"],
    officialUrl: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.17.htm",
    plainLanguageSummary: "A magistrate may release a defendant on personal bond with mental health treatment as a condition of release if the person has a mental illness or intellectual disability, the charge is nonviolent, and mental health treatment is recommended by a healthcare provider.",
    sourceId: "SRC-TCCP-ART17", reviewStatus: "draft",
    relatedProcedureIds: ["PROC-055"], relatedStatuteIds: ["STAT-TCCP-16-022"],
  },
]

import { RIGHTS_STATUTES } from "./rights"
STATUTES.push(...RIGHTS_STATUTES)

export function getStatuteById(id: string) {
  return STATUTES.find((s) => s.id === id)
}

export function getStatutesByCitation(query: string) {
  const q = query.toLowerCase()
  return STATUTES.filter(
    (s) => s.citation.toLowerCase().includes(q) || s.shortTitle.toLowerCase().includes(q)
  )
}

export function getStatutesByDomain(domain: Statute["domain"]) {
  return STATUTES.filter((s) => s.domain === domain)
}
