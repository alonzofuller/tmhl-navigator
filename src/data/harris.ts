/**
 * Harris County local mental health law data.
 * All content is DRAFT — requires qualified Texas attorney review before professional reliance.
 * Contact details must be verified with official sources before use.
 * Sources: Harris County government websites, HCPC, Harris Center public materials, Texas OCA.
 * Note: "HCPC" refers to Harris County Psychiatric Center (UT Harris County Psychiatric Center),
 * the primary public inpatient psychiatric facility. The Harris Center for Mental Health and IDD
 * is the LMHA (Local Mental Health Authority) for Harris County.
 */

export interface HarrisContact {
  id: string
  organization: string
  department: string
  purpose: string
  address?: string
  phone?: string
  fax?: string
  email?: string
  hours?: string
  officialUrl?: string
  verificationStatus: "verified-public" | "unverified-draft" | "historical"
  verifiedDate?: string
  notes?: string
}

export interface HarrisHospital {
  id: string
  name: string
  type: "public-psychiatric" | "private-psychiatric" | "general-with-psych" | "community"
  address?: string
  phone?: string
  admissionsPhone?: string
  emergencyPhone?: string
  bedCount?: string
  acceptsEmergencyDetention: boolean
  acceptsVoluntary: boolean
  medicareAccepted?: boolean
  medicaidAccepted?: boolean
  officialUrl?: string
  verificationStatus: "verified-public" | "unverified-draft" | "historical"
  notes?: string
}

// ── HARRIS CONTACTS ──────────────────────────────────────────────────────────

export const HARRIS_CONTACTS: HarrisContact[] = [
  {
    id: "HAR-COURT-PROB3",
    organization: "Harris County Probate Court No. 3",
    department: "Mental Health Division",
    purpose: "Primary court for Harris County civil commitment proceedings (Ch. 574); OPC hearings; medication orders (§ 574.106); extended services. The designated mental health probate court for Harris County.",
    address: "201 Caroline St., Suite 800, Houston, TX 77002",
    phone: "(713) 274-8574",
    hours: "Monday–Friday 8:00 AM–4:30 PM",
    officialUrl: "https://www.probatecourts.harriscountytx.gov/",
    verificationStatus: "unverified-draft",
    notes: "Harris County has four probate courts. Probate Court No. 3 is the designated mental health court. Confirm assignment with the clerk for any specific matter. Mental health docket clerk handles Ch. 574 filings separately.",
  },
  {
    id: "HAR-HARRIS-CENTER",
    organization: "The Harris Center for Mental Health and IDD",
    department: "Crisis and Outreach",
    purpose: "Harris County LMHA (Local Mental Health Authority). Coordinates emergency mental health services, crisis response (NeuroPsychiatric Center), jail diversion, outpatient treatment, and state hospital access. Primary referral hub for mental health services in Harris County.",
    address: "9401 Southwest Fwy., Houston, TX 77074",
    phone: "(713) 970-7000",
    hours: "Crisis services 24/7; administrative Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.theharriscenter.org",
    verificationStatus: "unverified-draft",
    notes: "The Harris Center operates the NeuroPsychiatric Center (NPC) for crisis stabilization and the HCPC intake process. They coordinate Ch. 573 emergency detention referrals and Ch. 574 applications.",
  },
  {
    id: "HAR-CRISIS-LINE",
    organization: "The Harris Center for Mental Health and IDD",
    department: "Crisis Hotline",
    purpose: "24/7 mental health crisis line for Harris County. First call for crisis referrals, mobile crisis response, and emergency psychiatric services coordination.",
    phone: "(832) 416-1177",
    hours: "24 hours, 7 days a week",
    officialUrl: "https://www.theharriscenter.org",
    verificationStatus: "unverified-draft",
    notes: "Also accessible via 988 with Harris County routing.",
  },
  {
    id: "HAR-HCPC",
    organization: "UT Harris County Psychiatric Center (HCPC)",
    department: "Admissions / Legal",
    purpose: "Primary public inpatient psychiatric facility for Harris County. Receives most Ch. 573 emergency detentions and Ch. 574 inpatient placements. Operated by UTHealth/UT System. Attorney access: facility legal department or patient advocate.",
    address: "2800 S. MacGregor Way, Houston, TX 77021",
    phone: "(713) 741-5100",
    hours: "Emergency services 24/7; administrative Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://hcpc.uth.edu/",
    verificationStatus: "unverified-draft",
    notes: "HCPC is operated by UTHealth Houston. For attorney access under § 574.003(c), contact the facility's patient advocate or legal department — not general admissions. HCPC is the most common placement facility in Harris County Ch. 574 proceedings.",
  },
  {
    id: "HAR-COUNTY-ATT",
    organization: "Harris County Attorney's Office",
    department: "Mental Health Division",
    purpose: "Files and prosecutes Ch. 574 commitment applications on behalf of Harris County. Coordinates with the Harris Center and HCPC. Represents the state in OPC, medication, and extended services proceedings.",
    address: "1019 Congress St., 15th Floor, Houston, TX 77002",
    phone: "(713) 274-5100",
    officialUrl: "https://www.harriscountytx.gov/county-attorney",
    verificationStatus: "unverified-draft",
    notes: "The Harris County Attorney (not the District Attorney) handles civil commitment matters. Contact the mental health division directly for case-specific questions.",
  },
  {
    id: "HAR-DA",
    organization: "Harris County District Attorney's Office",
    department: "Mental Health Division",
    purpose: "Criminal cases with mental health nexus; competency and restoration matters; criminal diversion for defendants with mental illness. NOT responsible for civil commitment — that is the County Attorney.",
    address: "1201 Franklin St., Houston, TX 77002",
    phone: "(713) 274-5800",
    officialUrl: "https://www.harriscountyda.com/",
    verificationStatus: "unverified-draft",
    notes: "Distinguish from the County Attorney (civil commitment) — the DA handles criminal cases with mental health components.",
  },
  {
    id: "HAR-PD-MH",
    organization: "Harris County Public Defender's Office",
    department: "Mental Health Unit",
    purpose: "Appointed counsel for indigent defendants in criminal cases with mental health issues and for proposed patients in civil commitment proceedings where counsel is appointed.",
    address: "1201 Franklin St., Suite 905, Houston, TX 77002",
    phone: "(713) 368-0016",
    officialUrl: "https://www.harriscountytx.gov/government/county-courts/public-defender",
    verificationStatus: "unverified-draft",
  },
  {
    id: "HAR-CONSTABLE",
    organization: "Harris County Constable Offices",
    department: "Mental Health Warrant Service",
    purpose: "Harris County constables serve mental health warrants (Ch. 573 warrant applications). The Probate Court No. 3 coordinates with constable offices for warrant service and emergency detention transport. Specific precinct assignment depends on the address.",
    phone: "Varies by precinct — see Harris County Constable offices",
    officialUrl: "https://www.harriscountytx.gov/government/constables",
    verificationStatus: "unverified-draft",
    notes: "Harris County has 8 constable precincts. The warrant is served by the constable of the precinct where the proposed patient is located. Confirm precinct with the Probate Court No. 3 clerk.",
  },
  {
    id: "HAR-PRETRIAL",
    organization: "Harris County Pretrial Services",
    department: "Mental Health Unit",
    purpose: "Mental health assessments at magistration; mental health bond conditions screening and monitoring; jail diversion coordination in Harris County.",
    address: "49 San Jacinto St., Houston, TX 77002",
    phone: "(713) 755-5900",
    officialUrl: "https://www.harriscountytx.gov/government/county-courts/pretrial-services",
    verificationStatus: "unverified-draft",
  },
  {
    id: "HAR-MH-COURT-CRIMINAL",
    organization: "Harris County Criminal Courts",
    department: "Mental Health Dockets",
    purpose: "Harris County has multiple mental health specialty courts and dockets for criminal cases. Includes felony mental health court (collaborative court model) and misdemeanor mental health docket. Contact the Harris County criminal court coordinator for current assignments.",
    address: "1201 Franklin St., Houston, TX 77002",
    phone: "(713) 274-4600",
    officialUrl: "https://www.harriscountytx.gov/government/county-courts",
    verificationStatus: "unverified-draft",
    notes: "Harris County has a large court system with many specialty court dockets. Confirm current mental health docket assignments and presiding judges with the court coordinator before appearing.",
  },
  {
    id: "HAR-STATE-HOSP",
    organization: "Rusk State Hospital",
    department: "Admissions",
    purpose: "Texas HHSC state psychiatric hospital. Harris County patients may be transferred to Rusk or other state hospitals when HCPC beds are unavailable. NTBHA/Harris Center coordinates state hospital placement.",
    address: "805 N. Dickinson Dr., Rusk, TX 75785",
    phone: "(903) 683-3421",
    officialUrl: "https://www.hhs.texas.gov/providers/long-term-care-providers/state-supported-living-centers-state-hospitals/rusk-state-hospital",
    verificationStatus: "unverified-draft",
    notes: "State hospital placement is coordinated by the LMHA (Harris Center) and HHSC, not by the court directly. Wait times for state hospital beds vary significantly.",
  },
  {
    id: "HAR-NPC",
    organization: "NeuroPsychiatric Center (NPC)",
    department: "Crisis Stabilization",
    purpose: "Crisis stabilization unit operated by the Harris Center. Provides short-term crisis stabilization as an alternative to inpatient psychiatric hospitalization. Accepts voluntary and emergency referrals.",
    address: "2800 S. MacGregor Way, Houston, TX 77021",
    phone: "(713) 970-4600",
    hours: "24/7 for crisis intake",
    officialUrl: "https://www.theharriscenter.org",
    verificationStatus: "unverified-draft",
    notes: "The NPC is co-located with HCPC on the South MacGregor campus. It is operated by the Harris Center (LMHA), not UTHealth. Distinguish from HCPC inpatient services.",
  },
]

// ── HARRIS HOSPITAL DIRECTORY ─────────────────────────────────────────────────

export const HARRIS_HOSPITALS: HarrisHospital[] = [
  {
    id: "HOSP-HCPC",
    name: "UT Harris County Psychiatric Center (HCPC)",
    type: "public-psychiatric",
    address: "2800 S. MacGregor Way, Houston, TX 77021",
    phone: "(713) 741-5100",
    emergencyPhone: "(713) 741-5100",
    bedCount: "Approx. 240 inpatient beds (verify)",
    acceptsEmergencyDetention: true,
    acceptsVoluntary: true,
    medicareAccepted: true,
    medicaidAccepted: true,
    officialUrl: "https://hcpc.uth.edu/",
    verificationStatus: "unverified-draft",
    notes: "Primary public psychiatric hospital for Harris County. The main destination for Ch. 573 emergency detentions and Ch. 574 commitments. Operated by UTHealth Houston.",
  },
  {
    id: "HOSP-MHC",
    name: "Mental Health Court at Ben Taub Hospital",
    type: "general-with-psych",
    address: "1504 Taub Loop, Houston, TX 77030",
    phone: "(713) 873-2000",
    acceptsEmergencyDetention: true,
    acceptsVoluntary: false,
    officialUrl: "https://www.harrishealth.org/en/services/pages/psychiatry.aspx",
    verificationStatus: "unverified-draft",
    notes: "Ben Taub Hospital (Harris Health System) has a psychiatric emergency unit. May receive Ch. 573 emergency detentions. Confirm current intake procedures.",
  },
  {
    id: "HOSP-MEMORIAL-BEHAVIORAL",
    name: "Memorial Hermann Behavioral Health",
    type: "private-psychiatric",
    address: "17080 Red Oak Dr., Houston, TX 77090",
    phone: "(281) 537-5500",
    acceptsEmergencyDetention: false,
    acceptsVoluntary: true,
    officialUrl: "https://www.memorialhermann.org/",
    verificationStatus: "unverified-draft",
    notes: "Private psychiatric facility. Generally does not accept Ch. 573 emergency detentions directly — confirm current intake policy.",
  },
  {
    id: "HOSP-BEHAVIORAL-CONNECTIONS",
    name: "Behavioral Hospital of Bellaire",
    type: "private-psychiatric",
    address: "5314 Dashwood Dr., Houston, TX 77081",
    phone: "(713) 600-9500",
    acceptsEmergencyDetention: false,
    acceptsVoluntary: true,
    officialUrl: "https://www.bhbhospital.com/",
    verificationStatus: "unverified-draft",
    notes: "Private psychiatric facility. Confirm intake policies and insurance acceptance before referral.",
  },
  {
    id: "HOSP-NPC",
    name: "NeuroPsychiatric Center (NPC)",
    type: "community",
    address: "2800 S. MacGregor Way, Houston, TX 77021",
    phone: "(713) 970-4600",
    acceptsEmergencyDetention: false,
    acceptsVoluntary: true,
    officialUrl: "https://www.theharriscenter.org",
    verificationStatus: "unverified-draft",
    notes: "Crisis stabilization unit run by the Harris Center (LMHA). Not a full inpatient hospital — crisis stabilization and step-down from HCPC. 24/7 crisis intake.",
  },
]
