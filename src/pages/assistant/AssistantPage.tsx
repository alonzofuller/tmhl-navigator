/**
 * TMHL Navigator — AI Reference Assistant (Phase 11)
 * Local Fuse.js search over TMHL content — no external API, no data transmitted.
 * "No patient identifiers in prompts." — input is attorney queries about law, not clients.
 * "Abstention for gaps" — explicit no-match messaging with official fallback links.
 * isPHI: false
 */

import {
  Badge,
  Body1,
  Button,
  Input,
  MessageBar,
  MessageBarBody,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import {
  Dismiss24Regular,
  Search24Regular,
  Warning24Regular,
} from "@fluentui/react-icons"
import Fuse from "fuse.js"
import { useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import {
  QUICK_TOPICS,
  SEARCH_INDEX,
  type ContentSource,
  type SearchEntry,
} from "../../data/searchIndex"

// ─── Fuse.js config ───────────────────────────────────────────────────────────

const fuse = new Fuse(SEARCH_INDEX, {
  keys: [
    { name: "title",   weight: 0.4 },
    { name: "content", weight: 0.35 },
    { name: "summary", weight: 0.15 },
    { name: "citation", weight: 0.1 },
  ],
  threshold: 0.45,
  includeScore: true,
  minMatchCharLength: 3,
})

// ─── Source metadata ──────────────────────────────────────────────────────────

const sourceConfig: Record<ContentSource, { label: string; color: "brand" | "informative" | "success" | "subtle" | "warning" }> = {
  "quick-answer":      { label: "Quick Answer",    color: "brand" },
  "statute":           { label: "Statute",          color: "informative" },
  "procedure":         { label: "Procedure",        color: "success" },
  "county-contact":    { label: "County Contact",   color: "subtle" },
  "county-procedure":  { label: "County Resource",  color: "subtle" },
  "document-template": { label: "Template",         color: "brand" },
  "document-reference":{ label: "Reference",        color: "subtle" },
  "patient-rights":    { label: "Patient Rights",   color: "warning" },
  "criminal-mh":       { label: "Criminal MH",      color: "subtle" },
}

// ─── Result card ─────────────────────────────────────────────────────────────

function ResultCard({ entry, isExternal }: { entry: SearchEntry; isExternal?: boolean }) {
  const cfg = sourceConfig[entry.source]
  const content = (
    <div
      style={{
        padding: "14px 16px",
        background: tokens.colorNeutralBackground2,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        borderRadius: 8,
        textDecoration: "none",
        display: "block",
        transition: "border-color 0.1s",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: tokens.colorNeutralForeground1, lineHeight: 1.3 }}>
          {entry.title}
        </div>
        <Badge color={cfg.color} appearance="tint" size="small" style={{ whiteSpace: "nowrap" }}>
          {cfg.label}
        </Badge>
      </div>

      <div style={{
        fontFamily: "monospace",
        fontSize: 11,
        color: tokens.colorNeutralForeground3,
        marginBottom: 8,
        padding: "2px 6px",
        background: tokens.colorNeutralBackground3,
        borderRadius: 4,
        display: "inline-block",
      }}>
        {entry.citation}
      </div>

      <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground1, display: "block", lineHeight: 1.6 }}>
        {entry.summary}
      </Body1>

      {!entry.definitive && (
        <div style={{ fontSize: 11, color: tokens.colorNeutralForeground3, marginTop: 6, fontStyle: "italic" }}>
          Verify with current official sources before professional reliance.
        </div>
      )}
    </div>
  )

  if (isExternal) {
    return (
      <a href={entry.path} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
        {content}
      </a>
    )
  }

  return (
    <Link to={entry.path} style={{ textDecoration: "none" }}>
      {content}
    </Link>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AssistantPage() {
  const [query, setQuery] = useState("")
  const [submitted, setSubmitted] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const results: SearchEntry[] = useMemo(() => {
    if (!submitted.trim() || submitted.trim().length < 3) return []
    return fuse.search(submitted).map((r) => r.item)
  }, [submitted])

  const grouped = useMemo(() => {
    const groups: Record<string, SearchEntry[]> = {}
    for (const entry of results) {
      if (!groups[entry.category]) groups[entry.category] = []
      groups[entry.category].push(entry)
    }
    return groups
  }, [results])

  const handleSearch = (q: string) => {
    const trimmed = q.trim()
    if (!trimmed) return
    setSubmitted(trimmed)
    if (trimmed && !history.includes(trimmed)) {
      setHistory((h) => [trimmed, ...h].slice(0, 8))
    }
  }

  const handleQuickTopic = (q: string) => {
    setQuery(q)
    handleSearch(q)
  }

  const handleClear = () => {
    setQuery("")
    setSubmitted("")
    inputRef.current?.focus()
  }

  const hasResults = results.length > 0
  const hasQuery = submitted.length >= 3

  return (
    <div style={{ padding: "24px", maxWidth: 980, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <span>AI Reference Assistant</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="brand" appearance="filled">AI Reference</Badge>
        <Badge color="success" appearance="tint">Local Search — No Data Transmitted</Badge>
        <Badge color="warning" appearance="tint">Not Legal Advice</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 6 }}>AI Reference Assistant</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Search Texas mental health law statutes, procedures, standards, and county resources.
        Results are grounded in TMHL Navigator's verified content with direct citations.
        Search is entirely local — no queries are sent to any server.
      </Body1>

      {/* Critical disclaimer */}
      <MessageBar intent="warning" style={{ marginBottom: 20, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>Not legal advice.</strong> This tool provides reference information for legal professionals.
          Results must be verified against current law before professional reliance.
          Do not enter client names, case numbers, or other identifying information — queries are not needed
          for search and serve no purpose here.
        </MessageBarBody>
      </MessageBar>

      {/* Search input */}
      <div style={{ maxWidth: 680, marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <Input
            ref={inputRef}
            contentBefore={<Search24Regular style={{ fontSize: 18 }} />}
            contentAfter={query ? (
              <Dismiss24Regular
                style={{ fontSize: 16, cursor: "pointer", color: tokens.colorNeutralForeground3 }}
                onClick={handleClear}
              />
            ) : undefined}
            placeholder="Ask about Texas mental health law — e.g. &quot;hearing deadline civil commitment&quot;"
            value={query}
            onChange={(_, d) => setQuery(d.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
            style={{ flex: 1, fontSize: 15 }}
          />
          <Button
            appearance="primary"
            onClick={() => handleSearch(query)}
            disabled={query.trim().length < 3}
          >
            Search
          </Button>
        </div>
        <div style={{ fontSize: 12, color: tokens.colorNeutralForeground3, marginTop: 6 }}>
          Search statutes, procedures, standards, county resources, templates, and checklists.
          Do not enter client or patient information.
        </div>
      </div>

      {/* Quick topics */}
      {!submitted && (
        <>
          <Subtitle1 style={{ display: "block", marginBottom: 10 }}>Quick Topics</Subtitle1>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.query}
                onClick={() => handleQuickTopic(topic.query)}
                style={{
                  padding: "7px 14px",
                  background: tokens.colorNeutralBackground2,
                  border: `1px solid ${tokens.colorNeutralStroke2}`,
                  borderRadius: 20,
                  cursor: "pointer",
                  fontSize: 13,
                  color: tokens.colorNeutralForeground1,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>{topic.icon}</span>
                {topic.label}
              </button>
            ))}
          </div>

          {/* Recent searches */}
          {history.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 600, color: tokens.colorNeutralForeground3, marginBottom: 8 }}>
                Recent searches
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {history.map((h) => (
                  <button
                    key={h}
                    onClick={() => { setQuery(h); handleSearch(h) }}
                    style={{
                      padding: "4px 10px",
                      background: "transparent",
                      border: `1px solid ${tokens.colorNeutralStroke2}`,
                      borderRadius: 12,
                      cursor: "pointer",
                      fontSize: 12,
                      color: tokens.colorNeutralForeground2,
                    }}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* How to use */}
          <div style={{
            padding: "16px 20px",
            background: tokens.colorNeutralBackground2,
            borderRadius: 8,
            maxWidth: 760,
            border: `1px solid ${tokens.colorNeutralStroke2}`,
          }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>How to use this tool</div>
            {[
              ["Ask about law", "\"What is the standard for competency?\" / \"How long can someone be held on emergency detention?\""],
              ["Find statutes", "\"Art. 46B\" / \"HSC 574\" / \"Sell factors\""],
              ["Find procedures", "\"civil commitment steps\" / \"competency process\""],
              ["Find county resources", "\"Dallas County mental health court\" / \"Harris County LMHA\""],
              ["Find templates", "\"motion competency exam\" / \"personal bond motion\""],
            ].map(([type, example]) => (
              <div key={type} style={{ display: "flex", gap: 12, marginBottom: 8, fontSize: 13 }}>
                <div style={{ fontWeight: 600, minWidth: 140, color: tokens.colorNeutralForeground2 }}>{type}</div>
                <div style={{ color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>{example}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Results */}
      {hasQuery && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 14, color: tokens.colorNeutralForeground2 }}>
              {hasResults
                ? <><strong>{results.length}</strong> results for "<strong>{submitted}</strong>"</>
                : <>No results for "<strong>{submitted}</strong>"</>
              }
            </div>
            <Button appearance="subtle" size="small" onClick={handleClear}>
              New search
            </Button>
          </div>

          {/* No-match — explicit abstention */}
          {!hasResults && (
            <div style={{
              padding: "20px 24px",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
              maxWidth: 680,
              marginBottom: 24,
            }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                <Warning24Regular style={{ color: tokens.colorPaletteYellowForeground1, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>
                    No matching content found
                  </div>
                  <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground2 }}>
                    TMHL Navigator does not have indexed content that matches your query.
                    This tool covers Texas mental health law (HSC Ch. 572–576, Art. 46B/46C/16.22/17.032 CCP)
                    and selected county resources. It does not cover general criminal law, family law, probate
                    law unrelated to mental health, federal law, or other jurisdictions.
                  </Body1>
                </div>
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Try these official sources:</div>
              <ul style={{ paddingLeft: 20, lineHeight: 2, fontSize: 13 }}>
                <li><a href="https://statutes.capitol.texas.gov" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>Texas Statutes — statutes.capitol.texas.gov</a></li>
                <li><a href="https://www.txcourts.gov/programs-services/mental-health-courts/" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>OCA Mental Health Courts — txcourts.gov</a></li>
                <li><a href="https://www.hhs.texas.gov/about-hhs/find-us/local-mental-health-authorities" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>DSHS LMHA Directory — hhs.texas.gov</a></li>
                <li><a href="https://www.casetext.com" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>Case law search — Casetext or Westlaw/Lexis</a></li>
              </ul>
              <Body1 style={{ fontSize: 12, color: tokens.colorNeutralForeground3, display: "block", marginTop: 8, fontStyle: "italic" }}>
                If this topic should be in TMHL Navigator, consider raising it with the platform's legal review team.
              </Body1>
            </div>
          )}

          {/* Grouped results */}
          {hasResults && Object.entries(grouped).map(([cat, entries]) => (
            <div key={cat} style={{ marginBottom: 28 }}>
              <div style={{
                fontSize: 12,
                fontWeight: 700,
                color: tokens.colorNeutralForeground3,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: 10,
                paddingBottom: 6,
                borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
              }}>
                {cat} · {entries.length} result{entries.length !== 1 ? "s" : ""}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {entries.map((entry) => {
                  const isExternal = entry.path.startsWith("http")
                  return <ResultCard key={entry.id} entry={entry} isExternal={isExternal} />
                })}
              </div>
            </div>
          ))}

          {/* Citation note */}
          {hasResults && (
            <div style={{
              marginTop: 8,
              padding: "10px 14px",
              background: tokens.colorNeutralBackground3,
              borderRadius: 6,
              fontSize: 12,
              color: tokens.colorNeutralForeground3,
              maxWidth: 680,
            }}>
              <strong>Citation note:</strong> Results cite the statutory basis from TMHL Navigator's content index.
              Verify all citations against current Texas statutes and case law before professional reliance.
              Search is local — no query data is transmitted to any server.
            </div>
          )}
        </div>
      )}

      {/* Scope disclaimer at bottom */}
      <div style={{
        marginTop: 40,
        padding: "14px 18px",
        background: tokens.colorNeutralBackground2,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        borderRadius: 8,
        maxWidth: 760,
        fontSize: 12,
        color: tokens.colorNeutralForeground3,
      }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Scope & Limitations</div>
        This reference tool covers Texas mental health law as indexed in TMHL Navigator.
        It does not cover general criminal law, family law, federal law, other states, or clinical topics.
        Content is DRAFT — requires qualified Texas attorney review before professional reliance.
        Not a substitute for Westlaw, Lexis, or other authoritative research platforms.
        No case law search. No claim of HIPAA compliance.
        County data limited to Dallas (verified), Harris (verified), and Tarrant (priority stub / unverified draft).
      </div>
    </div>
  )
}
