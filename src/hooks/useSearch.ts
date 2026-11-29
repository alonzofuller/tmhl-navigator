import { useMemo, useState } from "react"
import Fuse from "fuse.js"
import { ALL_SEARCH_ITEMS, type SearchItem, type SearchResultKind } from "../data"

export interface SearchFilters {
  kind?: SearchResultKind | ""
  jurisdiction?: string
  reviewStatus?: string
}

const fuse = new Fuse(ALL_SEARCH_ITEMS, {
  keys: [
    { name: "title", weight: 3 },
    { name: "subtitle", weight: 1 },
    { name: "description", weight: 2 },
    { name: "tags", weight: 2 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
})

export function useSearch() {
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState<SearchFilters>({})

  const results = useMemo<SearchItem[]>(() => {
    let base: SearchItem[] = []

    if (query.trim().length >= 2) {
      base = fuse.search(query.trim()).map((r) => r.item)
    } else {
      base = [...ALL_SEARCH_ITEMS]
    }

    // Apply filters
    if (filters.kind) {
      base = base.filter((r) => r.kind === filters.kind)
    }
    if (filters.jurisdiction) {
      base = base.filter((r) => r.jurisdiction.includes(filters.jurisdiction!))
    }
    if (filters.reviewStatus) {
      base = base.filter((r) => r.reviewStatus === filters.reviewStatus)
    }

    return base
  }, [query, filters])

  return { query, setQuery, filters, setFilters, results, total: ALL_SEARCH_ITEMS.length }
}
