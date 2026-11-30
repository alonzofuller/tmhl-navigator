import { useCallback, useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import {
  Input,
  Select,
  Label,
  Text,
  makeStyles,
  tokens,
  Divider,
  Button,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import { SearchRegular, DismissRegular, FilterRegular } from "@fluentui/react-icons"
import { useSearch, type SearchFilters } from "../hooks/useSearch"
import { SearchResultCard } from "../components/shared/SearchResultCard"
import type { SearchResultKind } from "../data"

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
    maxWidth: "100%",
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  searchRow: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "flex-end",
    flexWrap: "wrap",
  },
  searchInput: {
    flexGrow: 1,
    minWidth: "240px",
  },
  filterRow: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "flex-end",
    flexWrap: "wrap",
  },
  filterGroup: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
    minWidth: "160px",
  },
  resultsMeta: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  resultsList: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalXXL,
    color: tokens.colorNeutralForeground3,
  },
})

const KIND_OPTIONS: { label: string; value: SearchResultKind | "" }[] = [
  { label: "All types", value: "" },
  { label: "Procedures", value: "procedure" },
  { label: "Statutes", value: "statute" },
  { label: "Templates", value: "template" },
  { label: "Contacts", value: "contact" },
]

const JURISDICTION_OPTIONS = [
  { label: "All jurisdictions", value: "" },
  { label: "Statewide Texas", value: "statewide" },
  { label: "Dallas County", value: "dallas" },
  { label: "Harris County", value: "harris" },
  { label: "Tarrant County", value: "tarrant" },
]

const STATUS_OPTIONS = [
  { label: "All statuses", value: "" },
  { label: "Reviewed", value: "reviewed" },
  { label: "Draft", value: "draft" },
  { label: "Pending Review", value: "pending-review" },
  { label: "Stub", value: "stub" },
  { label: "Unverified", value: "unverified" },
]

export function SearchPage() {
  const styles = useStyles()
  const { query, setQuery, filters, setFilters, results, total } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)
  const [params] = useSearchParams()
  const urlQuery = params.get("q")
  useEffect(() => {
    if (urlQuery) setQuery(urlQuery)
  }, [urlQuery, setQuery])

  const setFilter = useCallback(
    <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }))
    },
    [setFilters]
  )

  const hasActiveFilters =
    query.trim().length > 0 || !!filters.kind || !!filters.jurisdiction || !!filters.reviewStatus

  const clearAll = () => {
    setQuery("")
    setFilters({})
    inputRef.current?.focus()
  }

  const showBrowseMode = query.trim().length < 2 && !filters.kind && !filters.jurisdiction && !filters.reviewStatus
  const displayCount = showBrowseMode ? Math.min(results.length, 50) : results.length

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <Text as="h1" size={700} weight="semibold">Search</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Search {total} entries — procedures, statutes, templates, and contacts.
        </Text>
      </div>

      <div className={styles.searchRow}>
        <Input
          ref={inputRef}
          className={styles.searchInput}
          contentBefore={<SearchRegular />}
          contentAfter={
            query.length > 0 ? (
              <Button
                appearance="subtle"
                size="small"
                icon={<DismissRegular />}
                onClick={() => setQuery("")}
                aria-label="Clear search"
              />
            ) : undefined
          }
          placeholder="Search by keyword, citation, procedure name, statute…"
          value={query}
          onChange={(_, d) => setQuery(d.value)}
          size="large"
          aria-label="Search"
        />
      </div>

      <div className={styles.filterRow}>
        <FilterRegular style={{ color: tokens.colorNeutralForeground3, alignSelf: "flex-end", marginBottom: "6px" }} />
        <div className={styles.filterGroup}>
          <Label htmlFor="filter-kind" size="small">Type</Label>
          <Select
            id="filter-kind"
            size="small"
            value={filters.kind ?? ""}
            onChange={(_, d) => setFilter("kind", (d.value as SearchResultKind | "") || undefined)}
          >
            {KIND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div className={styles.filterGroup}>
          <Label htmlFor="filter-jurisdiction" size="small">Jurisdiction</Label>
          <Select
            id="filter-jurisdiction"
            size="small"
            value={filters.jurisdiction ?? ""}
            onChange={(_, d) => setFilter("jurisdiction", d.value || undefined)}
          >
            {JURISDICTION_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div className={styles.filterGroup}>
          <Label htmlFor="filter-status" size="small">Review Status</Label>
          <Select
            id="filter-status"
            size="small"
            value={filters.reviewStatus ?? ""}
            onChange={(_, d) => setFilter("reviewStatus", d.value || undefined)}
          >
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        {hasActiveFilters && (
          <Button
            appearance="subtle"
            size="small"
            icon={<DismissRegular />}
            onClick={clearAll}
            style={{ alignSelf: "flex-end" }}
          >
            Clear all
          </Button>
        )}
      </div>

      <Divider />

      <div className={styles.resultsMeta} role="status" aria-live="polite">
        <Badge appearance="outline" size="small">
          {displayCount} {displayCount !== results.length ? `of ${results.length}` : ""} result{results.length !== 1 ? "s" : ""}
        </Badge>
        {showBrowseMode && <Text size={200}>Showing all entries — enter a search term to filter</Text>}
      </div>

      {results.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <SearchRegular style={{ fontSize: "48px", opacity: 0.3 }} />
          <Text size={500} weight="semibold">No results found</Text>
          <Text size={300}>Try different keywords, or clear filters to browse all content.</Text>
          <Button onClick={clearAll}>Clear filters</Button>
        </div>
      ) : (
        <div className={styles.resultsList} role="list" aria-label="Search results">
          {results.slice(0, displayCount).map((item) => (
            <div key={item.id} role="listitem">
              <SearchResultCard item={item} />
            </div>
          ))}
          {displayCount < results.length && (
            <Text size={200} style={{ color: tokens.colorNeutralForeground3, textAlign: "center" }}>
              Showing first {displayCount} results. Add more keywords to narrow results.
            </Text>
          )}
        </div>
      )}
    </div>
  )
}

