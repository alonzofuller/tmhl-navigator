import type { SearchItem } from "./index"
import { DOCUMENT_CATALOG } from "./documents"

// Ordered keyword → page rules; first match wins.
const CIVIL: [RegExp, string][] = [
  [/voluntary/i, "/civil/voluntary-admission"],
  [/emergency detention|573\.0/i, "/civil/emergency-detention"],
  [/protective custody|\bopc\b/i, "/civil/opc"],
  [/warrant/i, "/civil/warrants"],
  [/medicat/i, "/civil/medication"],
  [/extended/i, "/civil/extended"],
  [/discharge|release|appeal|furlough/i, "/civil/discharge"],
  [/hearing|probable cause/i, "/civil/hearings"],
  [/commitment|court-ordered|574/i, "/civil/involuntary-commitment"],
]
const CRIMINAL: [RegExp, string][] = [
  [/competen|46b/i, "/criminal/competency"],
  [/insanity|ngri|46c/i, "/criminal/insanity"],
  [/bond|17\.032|pretrial/i, "/criminal/bonds"],
  [/diversion|pti/i, "/criminal/diversion"],
  [/medicat/i, "/criminal/medication"],
  [/assess|16\.22/i, "/criminal/assessment"],
]
const ATTORNEY: [RegExp, string][] = [
  [/unknown patient|identif/i, "/attorney/patient-id"],
  [/hipaa|confidential/i, "/attorney/hipaa"],
  [/record/i, "/attorney/records"],
  [/represent|substitut|appoint/i, "/attorney/representation"],
  [/right/i, "/attorney/rights"],
]

function match(rules: [RegExp, string][], text: string, fallback: string) {
  return rules.find(([re]) => re.test(text))?.[1] ?? fallback
}

export function procedurePath(p: { title: string; domain?: string; tags?: string[] }) {
  const text = `${p.title} ${(p.tags ?? []).join(" ")}`
  switch (p.domain) {
    case "civil-mh":
      return match(CIVIL, text, "/civil")
    case "criminal-mh":
    case "diversion-jail":
      return match(CRIMINAL, text, "/criminal")
    case "attorney-access":
    case "attorney-representation":
      return match(ATTORNEY, text, "/attorney")
    default:
      return "/navigator"
  }
}

export function pathForSearchItem(item: SearchItem): string {
  const raw = item.raw as Record<string, unknown>
  switch (item.kind) {
    case "procedure":
      return procedurePath(raw as { title: string; domain?: string; tags?: string[] })
    case "statute":
      return raw.domain === "patient-rights" ? "/rights" : `/statutes?focus=${encodeURIComponent(item.id)}`
    case "template":
      return DOCUMENT_CATALOG.some((d) => d.id === item.id) ? `/documents/${item.id}` : "/documents"
    case "contact": {
      const j = item.jurisdiction.join(" ").toLowerCase()
      if (j.includes("dallas")) return "/dallas/contacts"
      if (j.includes("harris")) return "/harris/contacts"
      if (j.includes("tarrant")) return "/statewide/tarrant"
      return "/statewide/counties"
    }
  }
}

// Form codes such as CIV-001 → document page when it exists
export function pathForFormCode(code: string) {
  return DOCUMENT_CATALOG.some((d) => d.id === code) ? `/documents/${code}` : null
}
