export { PROCEDURES, getProcedureById, getProceduresByDomain, getProceduresByJurisdiction } from "./procedures"
export { STATUTES, getStatuteById, getStatutesByCitation, getStatutesByDomain } from "./statutes"
export { CONTACTS, getContactById, getContactsByJurisdiction } from "./contacts"
export { TEMPLATES, getTemplateById, getTemplatesByCategory, getTemplatesByJurisdiction } from "./templates"

export type SearchResultKind = "procedure" | "statute" | "template" | "contact"

export interface SearchItem {
  id: string
  kind: SearchResultKind
  title: string
  subtitle: string
  description: string
  jurisdiction: string[]
  tags: string[]
  reviewStatus: string
  raw: unknown
}

function toJurisdictionArray(j: unknown): string[] {
  if (Array.isArray(j)) return j as string[]
  if (typeof j === "string") return [j]
  return []
}

import { PROCEDURES } from "./procedures"
import { STATUTES } from "./statutes"
import { CONTACTS } from "./contacts"
import { TEMPLATES } from "./templates"

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = []

  for (const p of PROCEDURES) {
    items.push({
      id: p.id,
      kind: "procedure",
      title: p.title,
      subtitle: `Procedure ${p.catalogNumber} · ${p.domain}`,
      description: `${p.legalAuthority.join(", ")} — ${p.tags.join(", ")}`,
      jurisdiction: toJurisdictionArray(p.jurisdiction),
      tags: p.tags,
      reviewStatus: p.reviewStatus,
      raw: p,
    })
  }

  for (const s of STATUTES) {
    items.push({
      id: s.id,
      kind: "statute",
      title: `${s.citation} — ${s.shortTitle}`,
      subtitle: `Statute · ${s.domain}`,
      description: s.plainLanguageSummary,
      jurisdiction: toJurisdictionArray(s.jurisdiction),
      tags: [s.domain, s.citation],
      reviewStatus: s.reviewStatus,
      raw: s,
    })
  }

  for (const t of TEMPLATES) {
    items.push({
      id: t.id,
      kind: "template",
      title: t.title,
      subtitle: `${t.id} · ${t.classification} · ${t.category}`,
      description: t.purpose,
      jurisdiction: toJurisdictionArray(t.jurisdiction),
      tags: [t.category, t.classification],
      reviewStatus: t.reviewStatus,
      raw: t,
    })
  }

  for (const c of CONTACTS) {
    items.push({
      id: c.id,
      kind: "contact",
      title: c.organization,
      subtitle: `${c.type} · ${toJurisdictionArray(c.jurisdiction).join(", ")}`,
      description: c.purpose,
      jurisdiction: toJurisdictionArray(c.jurisdiction),
      tags: [c.type],
      reviewStatus: c.verificationStatus,
      raw: c,
    })
  }

  return items
}

export const ALL_SEARCH_ITEMS = buildSearchIndex()
