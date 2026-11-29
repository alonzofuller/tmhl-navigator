import { useState } from "react"
import {
  Text,
  Input,
  makeStyles,
  tokens,
  Dropdown,
  Option,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import { SearchRegular } from "@fluentui/react-icons"
import { STATUTES } from "../data/statutes"
import { StatuteCard } from "../components/shared/StatuteCard"
import type { Statute } from "../types"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  toolbar: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
    alignItems: "center",
  },
  list: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: tokens.spacingVerticalM,
    padding: `${tokens.spacingVerticalXXL} 0`,
    color: tokens.colorNeutralForeground3,
  },
})

const ALL_DOMAINS = Array.from(new Set(STATUTES.map((s) => s.domain))).sort()

function matchesQuery(s: Statute, q: string): boolean {
  const lq = q.toLowerCase()
  return (
    s.citation.toLowerCase().includes(lq) ||
    s.shortTitle.toLowerCase().includes(lq) ||
    s.plainLanguageSummary.toLowerCase().includes(lq) ||
    ((s as unknown as { tags?: string[] }).tags ?? []).some((t: string) => t.toLowerCase().includes(lq))
  )
}

export function StatutesPage() {
  const styles = useStyles()
  const [query, setQuery] = useState("")
  const [domainFilter, setDomainFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filtered = STATUTES.filter((s) => {
    if (query && !matchesQuery(s, query)) return false
    if (domainFilter !== "all" && s.domain !== domainFilter) return false
    if (statusFilter !== "all" && s.reviewStatus !== statusFilter) return false
    return true
  })

  return (
    <div className={styles.root}>
      <div>
        <Text as="h1" size={700} weight="semibold">Statutes &amp; Legal Authorities</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Texas Health &amp; Safety Code and Code of Criminal Procedure provisions. {STATUTES.length} statutes indexed. Citations link to official TLO text.
        </Text>
      </div>

      <div className={styles.toolbar}>
        <Input
          placeholder="Search citation, keyword, topic…"
          value={query}
          onChange={(_, d) => setQuery(d.value)}
          contentBefore={<SearchRegular />}
          style={{ flex: "1 1 220px", minWidth: "160px" }}
        />
        <Dropdown
          placeholder="Domain"
          value={domainFilter === "all" ? "All domains" : domainFilter}
          onOptionSelect={(_, d) => setDomainFilter(d.optionValue ?? "all")}
          style={{ minWidth: "180px" }}
        >
          <Option value="all">All domains</Option>
          {ALL_DOMAINS.map((d) => (
            <Option key={d} value={d}>{d}</Option>
          ))}
        </Dropdown>
        <Dropdown
          placeholder="Status"
          value={statusFilter === "all" ? "All statuses" : statusFilter}
          onOptionSelect={(_, d) => setStatusFilter(d.optionValue ?? "all")}
          style={{ minWidth: "160px" }}
        >
          <Option value="all">All statuses</Option>
          <Option value="reviewed">Reviewed</Option>
          <Option value="draft">Draft</Option>
          <Option value="pending-review">Pending review</Option>
          <Option value="stub">Stub</Option>
        </Dropdown>
        <Badge appearance="tint">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</Badge>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <Text size={500}>No statutes match your search</Text>
          <Text size={300}>Try a citation (e.g. "572.001") or keyword</Text>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map((s) => (
            <StatuteCard key={s.id} statute={s} />
          ))}
        </div>
      )}
    </div>
  )
}

