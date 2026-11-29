/**
 * Dallas County local mental health law data.
 * All content is DRAFT — requires qualified Texas attorney review before professional reliance.
 * Contact details must be verified with official sources before use.
 * Sources: Dallas County government websites, Texas OCA, Metrocare, NTBHA public materials.
 */

export interface DallasContact {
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

export interface DallasProgram {
  id: string
  name: string
  acronym?: string
  type: "specialty-court" | "diversion" | "crisis" | "housing" | "bond-alternative" | "community"
  targetPopulation: string
  eligibility: string[]
  exclusions: string[]
  referralProcess: string
  keyContacts: string[]
  legalAuthority?: string[]
  officialUrl?: string
  status: "active" | "inactive" | "unknown"
  verificationStatus: "verified-public" | "unverified-draft" | "historical"
  notes?: string
}

// ── DALLAS CONTACTS ──────────────────────────────────────────────────────────

export const DALLAS_CONTACTS: DallasContact[] = [
  {
    id: "DAL-COURT-PROB-1",
    organization: "Dallas County Probate Court No. 1",
    department: "Mental Health Division",
    purpose: "Civil commitment proceedings (Ch. 574); OPC hearings; medication orders (§ 574.106); extended services. The primary court for most civil commitment matters filed in Dallas County.",
    address: "600 Commerce St., Suite 650, Dallas, TX 75202",
    phone: "(214) 653-7099",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.dallascounty.org/government/probate-courts/",
    verificationStatus: "unverified-draft",
    notes: "Dallas County has two probate courts. Confirm which court has the specific matter before appearing. Mental health clerk handles Ch. 574 docket separately.",
  },
  {
    id: "DAL-COURT-PROB-2",
    organization: "Dallas County Probate Court No. 2",
    department: "Mental Health Division",
    purpose: "Civil commitment proceedings; guardianship matters involving mental illness. Shares the Ch. 574 docket with Probate Court No. 1.",
    address: "600 Commerce St., Suite 650, Dallas, TX 75202",
    phone: "(214) 653-7073",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.dallascounty.org/government/probate-courts/",
    verificationStatus: "unverified-draft",
  },
  {
    id: "DAL-COURT-MH",
    organization: "Dallas County Mental Health Court",
    department: "Criminal District Court with MH Jurisdiction",
    purpose: "Specialized felony mental health court (SET program). Handles felony defendants with serious mental illness — competency, diversion, treatment-based dispositions.",
    address: "Frank Crowley Courts Building, 133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-5800",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.dallascounty.org/",
    verificationStatus: "unverified-draft",
    notes: "Confirm current presiding judge and docket day with the clerk before appearing.",
  },
  {
    id: "DAL-COURT-MISD",
    organization: "Dallas County Criminal Courts at Law",
    department: "Misdemeanor Mental Health Docket",
    purpose: "Misdemeanor cases involving defendants with mental illness. Handles mental health PR bonds and misdemeanor diversion. Confirm which Criminal Court at Law presides over the mental health docket.",
    address: "133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-5800",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.dallascounty.org/",
    verificationStatus: "unverified-draft",
    notes: "Local rules and docket assignment change periodically. Verify current presiding court with the district clerk.",
  },
  {
    id: "DAL-METROCARE",
    organization: "Metrocare Services",
    department: "Crisis and Outreach",
    purpose: "Dallas County LMHA (Local Mental Health Authority). Coordinates emergency mental health services, crisis response, outpatient treatment, and jail diversion in Dallas County. Primary referral hub for mental health services.",
    address: "1380 River Bend Dr., Dallas, TX 75247",
    phone: "(214) 743-1200",
    fax: "(214) 743-1300",
    hours: "Crisis line 24/7; administrative Monday–Friday 8:00 AM–5:00 PM",
    officialUrl: "https://www.metrocareservices.org",
    verificationStatus: "unverified-draft",
    notes: "Metrocare operates the Dallas County crisis hotline. Also coordinates with NTBHA for regional services.",
  },
  {
    id: "DAL-METROCARE-CRISIS",
    organization: "Metrocare Services",
    department: "Crisis Hotline",
    purpose: "24/7 mental health crisis line for Dallas County. First call for crisis referrals, mobile crisis response coordination, and emergency psychiatric services referral.",
    phone: "(214) 743-1200",
    hours: "24 hours, 7 days a week",
    officialUrl: "https://www.metrocareservices.org",
    verificationStatus: "unverified-draft",
    notes: "Also accessible via 988 (Suicide and Crisis Lifeline) with Dallas County routing.",
  },
  {
    id: "DAL-NTBHA",
    organization: "North Texas Behavioral Health Authority (NTBHA)",
    department: "Regional Authority",
    purpose: "Regional behavioral health authority for 11-county area including Dallas County. Oversees LMHA contracts, state hospital access, and regional mental health programs.",
    address: "9535 Forest Ln., Suite 100, Dallas, TX 75243",
    phone: "(214) 613-2898",
    officialUrl: "https://www.ntbha.org",
    verificationStatus: "unverified-draft",
  },
  {
    id: "DAL-PARKLAND-BH",
    organization: "Parkland Health",
    department: "Behavioral Health Center",
    purpose: "Primary public psychiatric inpatient facility for Dallas County. Receives most Ch. 573 emergency detentions and Ch. 574 inpatient placements in Dallas County. Attorney access: facility legal department.",
    address: "5200 Harry Hines Blvd., Dallas, TX 75235",
    phone: "(214) 590-8000",
    officialUrl: "https://www.parklandhealth.org",
    verificationStatus: "unverified-draft",
    notes: "Contact facility legal department for § 574.003(c) attorney access requests, not general admissions.",
  },
  {
    id: "DAL-DA-MH",
    organization: "Dallas County District Attorney's Office",
    department: "Mental Health Division",
    purpose: "Prosecutorial review of Ch. 574 commitment applications; criminal cases with mental health nexus; competency and restoration matters; diversion eligibility review.",
    address: "133 N. Industrial Blvd., Suite 300, Dallas, TX 75207",
    phone: "(214) 653-3600",
    officialUrl: "https://www.dallascounty.org/government/da/",
    verificationStatus: "unverified-draft",
    notes: "Contact the DA mental health division directly for diversion program inquiries and competency coordination.",
  },
  {
    id: "DAL-PD-MH",
    organization: "Dallas County Public Defender's Office",
    department: "Mental Health Unit",
    purpose: "Appointed counsel for indigent defendants in criminal cases with mental health issues and for proposed patients in civil commitment proceedings.",
    address: "133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-3550",
    officialUrl: "https://www.dallascounty.org/government/public-defender/",
    verificationStatus: "unverified-draft",
  },
  {
    id: "DAL-PRETRIAL",
    organization: "Dallas County Pretrial Services",
    department: "Mental Health Unit",
    purpose: "Mental health assessments at magistration; mental health PR bond screening and monitoring; jail diversion coordination.",
    address: "133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-7008",
    officialUrl: "https://www.dallascounty.org/",
    verificationStatus: "unverified-draft",
    notes: "Key contact for mental health PR bond requests and pretrial mental health monitoring conditions.",
  },
  {
    id: "DAL-LEIUTENANT-CRISIS",
    organization: "Dallas Police Department",
    department: "Mental Health Division / Crisis Intervention Team",
    purpose: "CIT-trained officers for mental health crisis response; coordinates with Metrocare for mobile crisis; primary Ch. 573 initiating agency in the city of Dallas.",
    phone: "(214) 671-3001",
    officialUrl: "https://www.dallaspolice.net/",
    verificationStatus: "unverified-draft",
  },
  {
    id: "DAL-OCA-MH",
    organization: "Texas Office of Court Administration",
    department: "Mental Health Courts Program",
    purpose: "Statewide oversight and funding for mental health specialty courts including Dallas SET. OCA maintains directory of certified mental health courts.",
    officialUrl: "https://www.txcourts.gov/programs-services/mental-health/",
    verificationStatus: "verified-public",
  },
]

// ── DALLAS PROGRAMS ──────────────────────────────────────────────────────────

export const DALLAS_PROGRAMS: DallasProgram[] = [
  {
    id: "DAL-PROG-SET",
    name: "Stepped Enhancement Track",
    acronym: "SET",
    type: "specialty-court",
    targetPopulation: "Felony defendants with serious mental illness (schizophrenia, bipolar disorder, major depressive disorder) in Dallas County criminal courts",
    eligibility: [
      "Charged with a felony offense in Dallas County",
      "Diagnosed with a serious mental illness (not primarily substance use disorder)",
      "Competent to stand trial or expected to be restored",
      "Willing to participate voluntarily",
      "Not charged with a capital offense (generally)",
    ],
    exclusions: [
      "Capital murder charges (presumptive exclusion — verify current policy)",
      "Primarily substance use disorder without serious mental illness",
      "Sex offenders in some tracks (verify current policy)",
    ],
    referralProcess: "Referral by defense counsel, prosecutor, or court. Contact the Dallas County Mental Health Court coordinator. Defense counsel should raise at first appearance or arraignment. Prosecutor's consent may be required depending on the track.",
    keyContacts: ["DAL-COURT-MH", "DAL-DA-MH", "DAL-PD-MH"],
    legalAuthority: ["Tex. Code Crim. Proc. Art. 17.032", "Tex. Gov. Code Ch. 125 (specialty courts)"],
    officialUrl: "https://www.dallascounty.org/",
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "SET operates multiple tracks (pre-plea and post-plea). Confirm current track options and eligibility with the court coordinator. Program structure has evolved over time.",
  },
  {
    id: "DAL-PROG-DEFLECTS",
    name: "Dallas Deflects",
    type: "diversion",
    targetPopulation: "Persons in mental health or substance use crisis encountered by police — diversion at point of arrest or citation",
    eligibility: [
      "Encounter with law enforcement in Dallas County",
      "Mental health or substance use crisis is primary presenting issue",
      "Nonviolent offense or no offense",
    ],
    exclusions: [
      "Violent offenses",
      "Active warrants (may affect eligibility — verify)",
    ],
    referralProcess: "Law enforcement officer refers at the scene using the Dallas Deflects protocol. Mobile crisis response team deployed. Can result in transport to crisis facility instead of arrest.",
    keyContacts: ["DAL-LEIUTENANT-CRISIS", "DAL-METROCARE"],
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "Dallas Deflects is a law enforcement diversion program, not a court-based diversion. Attorneys are generally not involved at this stage — it occurs before arrest.",
  },
  {
    id: "DAL-PROG-CRISIS-PROJECT",
    name: "Crisis Services Project",
    type: "crisis",
    targetPopulation: "Persons in mental health crisis in Dallas County — including jail-based crisis intervention",
    eligibility: ["Dallas County residents or persons encountered in Dallas County"],
    exclusions: [],
    referralProcess: "Law enforcement, hospital ED, or self-referral. Metrocare crisis line is the primary intake point.",
    keyContacts: ["DAL-METROCARE-CRISIS", "DAL-METROCARE", "DAL-PARKLAND-BH"],
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "The Crisis Services Project coordinates multiple crisis response modalities including mobile crisis, crisis stabilization units, and ED diversion.",
  },
  {
    id: "DAL-PROG-FUSE",
    name: "Frequent Users Systems Engagement",
    acronym: "FUSE",
    type: "housing",
    targetPopulation: "Individuals with mental illness who are frequent users of multiple crisis systems (jail, emergency psychiatric services, homeless shelters) — housing-first intervention",
    eligibility: [
      "Documented frequent use of two or more systems (jail, emergency psychiatric, homeless services)",
      "Diagnosed with serious mental illness",
      "Homeless or unstably housed",
    ],
    exclusions: [
      "Sex offenders in some housing programs (verify)",
      "Active violence risk may affect housing placement options",
    ],
    referralProcess: "Referral through Metrocare, Dallas County Pretrial Services, or the Dallas County LMHA coordination. Not a court-based program — operates outside the criminal court process.",
    keyContacts: ["DAL-METROCARE", "DAL-NTBHA"],
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "FUSE uses a housing-first model. Clients are placed in permanent supportive housing with wraparound services. Outcomes tracked by NTBHA.",
  },
  {
    id: "DAL-PROG-MH-PR-BOND",
    name: "Mental Health PR Bond",
    type: "bond-alternative",
    targetPopulation: "Dallas County defendants with mental illness detained pretrial who are eligible for release with mental health conditions",
    eligibility: [
      "Detained in Dallas County Jail pending trial",
      "Diagnosed with or presenting symptoms of mental illness",
      "No prior violent offense history that precludes release (case-specific)",
      "Mental health treatment as a condition of release is clinically appropriate",
    ],
    exclusions: [
      "Capital or first-degree felony charges (may still be considered — case-specific)",
      "Active mental health hold may need resolution first",
    ],
    referralProcess: "Defense counsel files a motion for personal bond with mental health conditions. Pretrial Services mental health unit conducts assessment. Judge orders conditions. Metrocare or NTBHA monitors compliance.",
    keyContacts: ["DAL-PRETRIAL", "DAL-METROCARE", "DAL-COURT-MISD"],
    legalAuthority: ["Tex. Code Crim. Proc. Art. 17.032 (mental health release)", "Art. 17.03 (personal bond)"],
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "Art. 17.032 creates a presumption of release on personal bond for certain misdemeanor defendants with mental illness. Felony cases require more advocacy. Pretrial Services coordinates mental health conditions.",
  },
  {
    id: "DAL-PROG-MISD-MH-COURT",
    name: "Dallas County Misdemeanor Mental Health Court",
    type: "specialty-court",
    targetPopulation: "Misdemeanor defendants with serious mental illness in Dallas County",
    eligibility: [
      "Charged with a Class A or B misdemeanor in Dallas County",
      "Mental illness is a significant factor in the offense",
      "Willing to participate in treatment",
    ],
    exclusions: ["Family violence misdemeanors may be handled separately"],
    referralProcess: "Referral by defense counsel or prosecutor. Contact the criminal court at law with the current mental health docket. Pretrial Services screens defendants at magistration.",
    keyContacts: ["DAL-COURT-MISD", "DAL-PRETRIAL", "DAL-PD-MH"],
    legalAuthority: ["Tex. Gov. Code Ch. 125", "Tex. Code Crim. Proc. Art. 17.032"],
    status: "active",
    verificationStatus: "unverified-draft",
    notes: "Docket assignment changes periodically. Verify which Criminal Court at Law presides over the misdemeanor mental health docket before filing.",
  },
]
