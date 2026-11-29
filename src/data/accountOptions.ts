// Choices for the professional profile. Keep in sync with convex/profiles.ts.
export const ROLE_OPTIONS = [
  { value: "attorney", label: "Attorney (defense or appointed counsel)" },
  { value: "prosecutor", label: "Prosecutor / county or district attorney" },
  { value: "judge-court-staff", label: "Judge, magistrate or court staff" },
  { value: "clinician", label: "Psychiatrist, psychologist or clinician" },
  { value: "hospital-staff", label: "Hospital or facility staff" },
  { value: "law-enforcement", label: "Law enforcement" },
  { value: "advocate", label: "Advocate or social worker" },
  { value: "other", label: "Other professional" },
] as const

export const COUNTY_OPTIONS = [
  { value: "dallas", label: "Dallas County", path: "/dallas" },
  { value: "harris", label: "Harris County", path: "/harris" },
  { value: "tarrant", label: "Tarrant County", path: "/statewide/tarrant" },
  { value: "statewide", label: "Statewide / multiple counties", path: "/statewide" },
  { value: "other", label: "Another Texas county", path: "/statewide/counties" },
] as const

export const AREA_OPTIONS = [
  { value: "civil", label: "Civil commitment (Health & Safety Code)", path: "/civil" },
  { value: "criminal", label: "Criminal mental health (Code of Criminal Procedure)", path: "/criminal" },
  { value: "attorney-access", label: "Attorney access to patients and records", path: "/attorney" },
  { value: "patient-rights", label: "Patient rights", path: "/rights" },
  { value: "documents", label: "Forms and documents", path: "/documents" },
] as const

export function labelFor(options: ReadonlyArray<{ value: string; label: string }>, value: string | undefined) {
  return options.find((o) => o.value === value)?.label ?? "Not set"
}
