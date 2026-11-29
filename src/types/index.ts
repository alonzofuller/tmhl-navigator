// Core content types for TMHL Navigator
// No patient, client, or case entities of any kind.

// ─── Review / draft status ───────────────────────────────────────────────────

export type ReviewStatus =
  | "reviewed"       // attorney-reviewed, source-verified
  | "draft"          // draft for attorney review; not authoritative
  | "pending-review" // content exists; legal review outstanding
  | "stub"           // placeholder; not yet populated

// ─── Jurisdictions ───────────────────────────────────────────────────────────

export type JurisdictionSlug =
  | "dallas"
  | "harris"
  | "tarrant"
  | "statewide"
  | string // other Texas county slugs

export interface Jurisdiction {
  id: string
  name: string              // "Dallas County"
  slug: JurisdictionSlug
  type: "county" | "state"
  coverageStatus: "flagship" | "priority" | "indexed" | "stub"
  profileComplete: boolean
  lastVerified?: string     // ISO date
  officialCourtsUrl?: string
  notes?: string
}

// ─── Sources ─────────────────────────────────────────────────────────────────

export interface Source {
  id: string
  title: string
  issuer: string            // "Texas Legislature Online", "Harris County Clerk"
  officialUrl: string
  date?: string             // publication or effective date ISO
  checkedAt?: string        // ISO date
  valid: boolean
  license?: string
  notes?: string
}

// ─── Statutes ────────────────────────────────────────────────────────────────

export type StatuteDomain =
  | "civil-commitment"
  | "emergency-detention"
  | "criminal-mh"
  | "competency"
  | "insanity"
  | "hipaa-confidentiality"
  | "patient-rights"
  | "diversion"
  | "records"
  | "general"

export interface Statute {
  id: string
  citation: string          // "Tex. Health & Safety Code § 574.001"
  shortTitle: string
  domain: StatuteDomain
  jurisdiction: JurisdictionSlug | JurisdictionSlug[]
  effectiveDate?: string
  officialUrl: string
  plainLanguageSummary: string
  fullText?: string
  sourceId: string
  reviewStatus: ReviewStatus
  lastVerified?: string
  relatedProcedureIds: string[]
  relatedStatuteIds: string[]
}

// ─── Workflow nodes / edges ───────────────────────────────────────────────────

export type ProcedureRole =
  | "defense-attorney"
  | "civil-commitment-attorney"
  | "prosecutor"
  | "public-defender"
  | "healthcare-professional"
  | "court-personnel"
  | "paralegal"
  | "agency"
  | "general-public"

export type ProcedureDomain =
  | "civil-mh"
  | "attorney-representation"
  | "attorney-access"
  | "hipaa-records"
  | "patient-rights"
  | "criminal-mh"
  | "diversion-jail"
  | "referral-coordination"

export interface WorkflowStep {
  id: string
  stepNumber: number
  title: string
  description: string
  responsibleParty: string
  exactActions: string[]
  triggeringEvents: string[]
  prerequisites: string[]
  documents: string[]          // template IDs
  deadlines: DeadlineRef[]
  outcomes: string[]
  legalAuthority: string[]     // statute citations
  contactIds: string[]
  notes?: string
  isDecisionPoint?: boolean
  branchOptions?: { label: string; nextStepId: string }[] | string[]
}

export interface DeadlineRef {
  label: string
  statutoryBasis?: string
  daysFromTrigger?: number
  triggerEvent?: string
  notes?: string
  verified: boolean
}

export interface Procedure {
  id: string                   // e.g. "PROC-001"
  catalogNumber: number
  title: string
  domain: ProcedureDomain
  applicableRoles: ProcedureRole[]
  jurisdiction: JurisdictionSlug | JurisdictionSlug[]
  stage?: string               // e.g. "pre-hearing", "hearing", "post-hearing"
  legalAuthority: string[]     // statute citations
  prerequisites: string[]
  workflowSteps: WorkflowStep[]
  formIds: string[]
  contactIds: string[]
  relatedProcedureIds: string[]
  outcomes: string[]
  exceptions: string[]
  alternativeRoutes: string[]
  sourceIds: string[]
  reviewStatus: ReviewStatus
  lastVerified?: string
  draftNote?: string
  tags: string[]
}

// ─── SOP / practice manual ───────────────────────────────────────────────────

export interface SOP {
  id: string
  title: string
  purpose: string
  scope: string
  authority: string[]
  prerequisites: string[]
  responsibilities: Record<string, string>  // role → responsibility
  proceduralSteps: string[]
  evidence: string[]
  documents: string[]
  contacts: string[]
  deadlines: DeadlineRef[]
  alternatives: string[]
  outcomes: string[]
  qaChecklist: string[]
  sourceIds: string[]
  reviewStatus: ReviewStatus
  lastVerified?: string
}

// ─── Documents / templates ────────────────────────────────────────────────────

export type TemplateCategory =
  | "representation"
  | "records-confidentiality"
  | "commitment-hearings"
  | "criminal-mh"
  | "civil-mh"
  | "attorney-representation"

export type TemplateClassification =
  | "official-form"            // current official court/agency form
  | "attorney-draft"           // non-official draft; must be customized before use
  | "court-form"
  | "checklist"
  | "letter"
  | "motion"
  | "order"
  | "authorization"
  | "subpoena"
  | "notice"
  | "referral"
  | "practice-resource"

export interface TemplateField {
  id: string
  label: string
  placeholder: string
  required: boolean
  type: "text" | "date" | "textarea" | "select"
  options?: string[]
  hint?: string
  isPHI: false               // always false — no PHI stored
}

export interface Template {
  id: string                   // e.g. "REP-001"
  title: string
  purpose: string
  category: TemplateCategory
  classification: TemplateClassification
  jurisdiction: JurisdictionSlug | JurisdictionSlug[] | "all"
  prerequisites: string[]
  authority: string | string[]
  fields: TemplateField[]
  contentTemplate: string      // template string with {{FIELD_ID}} placeholders
  officialSourceUrl?: string   // for official forms
  version: string
  reviewStatus: ReviewStatus
  lastVerified?: string
  exportFormats: ("docx" | "pdf" | "text" | "print")[]
  draftWarning?: string        // shown for attorney-draft classification
  relatedProcedureIds: string[]
}

// ─── Contacts / directory ─────────────────────────────────────────────────────

export type ContactType =
  | "court"
  | "agency"
  | "facility"
  | "program"
  | "county-attorney"
  | "constable"
  | "clerk"
  | "prosecutor"

export interface ContactDepartment {
  name: string
  purpose: string
  phone?: string
  email?: string
  fax?: string
  hours?: string
  notes?: string
  verified?: boolean
  verificationStatus?: string
}

export interface ContactAddress {
  street: string
  city: string
  state: string
  zip: string
}

export interface Contact {
  id: string
  organization: string
  type: ContactType
  jurisdiction: JurisdictionSlug | JurisdictionSlug[]
  purpose: string
  address?: string | ContactAddress
  mainPhone?: string
  officialUrl?: string
  departments: ContactDepartment[]
  serviceScope: string | string[]
  sourceDate?: string
  lastVerified?: string
  verificationStatus: "verified" | "unverified" | "historical"
  notes?: string
}

// ─── Programs ─────────────────────────────────────────────────────────────────

export interface Program {
  id: string
  name: string
  jurisdiction: JurisdictionSlug
  type: string
  eligibility: string[]
  exclusions: string[]
  phases: string[]
  duration?: string
  outcomes: string[]
  referralProcess: string
  contactId?: string
  sourceIds: string[]
  reviewStatus: ReviewStatus
  lastVerified?: string
  active: boolean
}

// ─── Attorney access scenarios ────────────────────────────────────────────────

export type AttorneyAccessScenario =
  | "unknown-patient-id"
  | "unknown-cause-number"
  | "appointed-counsel-assigned"
  | "hospital-cites-hipaa"
  | "patient-cannot-sign"
  | "unable-to-communicate"

export interface AttorneyAccessPath {
  scenario: AttorneyAccessScenario
  label: string
  description: string
  steps: WorkflowStep[]
  requiredDocuments: string[]    // template IDs
  escalationPath: string[]
  legalAuthority: string[]
  phoneScript?: string
}

// ─── Search index entry ───────────────────────────────────────────────────────

export interface SearchEntry {
  id: string
  type: "procedure" | "statute" | "template" | "contact" | "program" | "county"
  title: string
  description: string
  keywords: string[]
  jurisdiction: JurisdictionSlug | "all"
  domain?: string
  reviewStatus: ReviewStatus
  url: string
}

// ─── UI / navigation types ────────────────────────────────────────────────────

export type SidebarGroup =
  | "general"
  | "jurisdiction-centers"
  | "mental-health-law"
  | "attorney-practice-tools"
  | "professional-resources"

export interface NavItem {
  id: string
  label: string
  icon?: string
  path: string
  group: SidebarGroup
  badge?: string
  children?: NavItem[]
}

export type ThemeMode = "light" | "dark" | "system" | "high-contrast"
