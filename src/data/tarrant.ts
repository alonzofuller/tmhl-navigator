/**
 * Tarrant County mental health data — TMHL Navigator Phase 9
 * Priority stub profile — Fort Worth / Tarrant County.
 * ALL content is DRAFT / unverified — requires verification with official Tarrant County
 * sources before professional reliance. isPHI: false.
 * "Never invent contacts" — all contacts are flagged unverified-draft.
 */

export type VerificationStatus = "verified-public" | "unverified-draft" | "historical"

export interface TarrantContact {
  name: string
  department?: string
  purpose: string
  address?: string
  phone?: string
  website?: string
  verificationStatus: VerificationStatus
  notes?: string
}

export const TARRANT_CONTACTS: TarrantContact[] = [
  {
    name: "Tarrant County Probate Court No. 1",
    purpose: "Mental health civil commitment proceedings — primary mental health jurisdiction",
    address: "100 W. Weatherford St., Fort Worth, TX 76196 (unverified — confirm current location)",
    phone: "(817) 884-1240 (unverified draft — confirm before calling)",
    verificationStatus: "unverified-draft",
    notes: "Tarrant County has two probate courts. Confirm which court handles mental health applications — division may vary. Contact OCA at txcourts.gov for current assignments.",
  },
  {
    name: "Tarrant County Probate Court No. 2",
    purpose: "Mental health civil commitment proceedings — confirm current assignment",
    address: "100 W. Weatherford St., Fort Worth, TX 76196 (unverified)",
    phone: "(817) 884-1414 (unverified draft — confirm before calling)",
    verificationStatus: "unverified-draft",
    notes: "Contact the Tarrant County District Clerk or Probate Court clerk to confirm current mental health docket assignment between Courts 1 and 2.",
  },
  {
    name: "MHMR of Tarrant County",
    department: "Local Mental Health Authority",
    purpose: "LMHA for Tarrant County — crisis services, inpatient referrals, outpatient MH services, jail diversion, competency restoration coordination",
    address: "3840 Hulen St., Fort Worth, TX 76107 (unverified draft)",
    phone: "(817) 335-3022 (unverified draft — confirm current crisis line)",
    website: "https://mhmrtc.org (unverified — confirm current URL)",
    verificationStatus: "unverified-draft",
    notes: "MHMR of Tarrant County is the designated LMHA. They coordinate emergency detention, Art. 16.22 assessments, and inpatient referrals. Phone and address unverified — confirm before calling.",
  },
  {
    name: "JPS Health Network",
    department: "Mental Health Services / Psychiatric Emergency",
    purpose: "Public hospital — Ch. 573 emergency detention, psychiatric emergency services, inpatient mental health",
    address: "1500 S. Main St., Fort Worth, TX 76104 (unverified draft)",
    phone: "(817) 921-3431 (unverified — confirm psychiatric services line)",
    verificationStatus: "unverified-draft",
    notes: "JPS Health Network is the publicly funded hospital for Tarrant County. It is the primary public psychiatric facility for emergency detentions and inpatient referrals. Hours, bed availability, and intake process — confirm directly with the facility.",
  },
  {
    name: "Tarrant County District Attorney's Office",
    department: "Mental Health Division (if any)",
    purpose: "Criminal prosecution; mental health diversion coordination in criminal cases",
    address: "401 W. Belknap St., Fort Worth, TX 76196 (unverified)",
    phone: "(817) 884-1400 (main — unverified)",
    verificationStatus: "unverified-draft",
    notes: "Confirm whether the Tarrant County DA maintains a dedicated mental health division or prosecutor. Procedures for criminal MH diversion and competency cases should be confirmed with the criminal courts clerk.",
  },
  {
    name: "Tarrant County Public Defender's Office",
    purpose: "Indigent defense — mental health representation in criminal proceedings",
    address: "200 W. Weatherford St., Fort Worth, TX 76196 (unverified)",
    phone: "(817) 884-1310 (unverified)",
    verificationStatus: "unverified-draft",
    notes: "Confirm whether Tarrant County has a dedicated mental health public defender unit. The public defender handles appointed criminal cases; civil commitment appointments may be handled separately.",
  },
  {
    name: "Fort Worth Police Department — CIT Program",
    purpose: "Crisis Intervention Team — pre-arrest mental health response",
    address: "505 W. Felix St., Fort Worth, TX 76115 (unverified)",
    phone: "(817) 335-4222 (non-emergency — unverified)",
    verificationStatus: "unverified-draft",
    notes: "FWPD has a CIT program. For mental health emergencies, 911 connects to dispatch; request a CIT officer when available. Confirm current CIT protocols with FWPD.",
  },
  {
    name: "Tarrant County Pretrial Services",
    purpose: "Bond supervision, Art. 16.22 assessments, mental health bond conditions coordination",
    verificationStatus: "unverified-draft",
    notes: "Contact information unavailable — confirm through Tarrant County Criminal Courts clerk. Pretrial services coordinates mental health bond conditions and Art. 16.22 referrals.",
  },
  {
    name: "Rusk State Hospital",
    purpose: "DSHS state hospital — inpatient competency restoration and civil commitment",
    address: "805 N. Dickinson Dr., Rusk, TX 75785 (confirmed public facility)",
    phone: "DSHS: (512) 206-5000 (DSHS main — confirm Rusk direct line)",
    verificationStatus: "unverified-draft",
    notes: "Rusk State Hospital serves multiple regions including North Texas. Tarrant County defendants committed for competency restoration are typically placed at DSHS facilities including Rusk or Vernon State Hospital. Placement is coordinated by DSHS.",
  },
]

export const TARRANT_STATUS_NOTE = `
Tarrant County is a Priority Stub profile in TMHL Navigator. All contact information,
court assignments, and procedures are unverified draft content compiled from publicly
available general information. NOTHING on this page has been independently verified with
Tarrant County officials. Before professional reliance:
- Confirm court assignments with the Tarrant County Probate Court clerks
- Confirm MHMR of Tarrant County contact information at mhmrtc.org
- Confirm JPS Health Network psychiatric intake at jpshealth.org
- Confirm DA and public defender structures with local criminal defense counsel
`.trim()
