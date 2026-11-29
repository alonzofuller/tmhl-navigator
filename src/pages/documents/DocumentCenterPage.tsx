import {
  Badge,
  Body1,
  Card,
  CardHeader,
  Dropdown,
  Input,
  MessageBar,
  MessageBarBody,
  Option,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import {
  DocumentBulletList24Regular,
  DocumentText24Regular,
  Link24Regular,
  Search24Regular,
} from "@fluentui/react-icons"
import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  DOCUMENT_CATALOG,
  DOCUMENT_CATEGORIES,
  type DocumentType,
} from "../../data/documents"

const typeConfig: Record<DocumentType, { label: string; color: "brand" | "informative" | "subtle"; icon: React.ReactNode }> = {
  "template":      { label: "Template", color: "brand",         icon: <DocumentText24Regular style={{ fontSize: 16 }} /> },
  "official-link": { label: "Official Link", color: "informative", icon: <Link24Regular style={{ fontSize: 16 }} /> },
  "reference":     { label: "Reference", color: "subtle",       icon: <DocumentBulletList24Regular style={{ fontSize: 16 }} /> },
}

const categoryCounts = DOCUMENT_CATALOG.reduce<Record<string, number>>((acc, d) => {
  acc[d.category] = (acc[d.category] ?? 0) + 1
  return acc
}, {})

export default function DocumentCenterPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string>("All Categories")
  const [docType, setDocType] = useState<string>("All Types")

  const filtered = useMemo(() => {
    return DOCUMENT_CATALOG.filter((d) => {
      const q = search.toLowerCase()
      const matchSearch =
        !search ||
        d.title.toLowerCase().includes(q) ||
        d.subtitle?.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.statute?.toLowerCase().includes(q) ||
        d.tags?.some((t) => t.toLowerCase().includes(q))
      const matchCat = category === "All Categories" || d.category === category
      const matchType = docType === "All Types" || d.type === docType
      return matchSearch && matchCat && matchType
    })
  }, [search, category, docType])

  const templateCount = DOCUMENT_CATALOG.filter((d) => d.type === "template").length
  const officialCount = DOCUMENT_CATALOG.filter((d) => d.type === "official-link").length
  const referenceCount = DOCUMENT_CATALOG.filter((d) => d.type === "reference").length

  return (
    <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <span>Document Center</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="brand" appearance="filled">{DOCUMENT_CATALOG.length} Documents</Badge>
        <Badge color="brand" appearance="tint">{templateCount} Templates</Badge>
        <Badge color="informative" appearance="tint">{officialCount} Official Links</Badge>
        <Badge color="subtle" appearance="tint">{referenceCount} References</Badge>
        <Badge color="warning" appearance="tint">DRAFT — Attorney Review Required</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Document Center</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 820 }}>
        Templates, official form links, and reference checklists for Texas mental health law practice.
        Templates are fillable in-browser and can be printed or copied. All templates are DRAFT and
        require review by a qualified Texas attorney before professional use.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 820 }}>
        <MessageBarBody>
          <strong>DRAFT content.</strong> All templates require qualified Texas attorney review before filing or sending.
          Official form links point to Texas government sources but should be verified as current before reliance.
          This is not a practice management system — no documents are stored or transmitted.
        </MessageBarBody>
      </MessageBar>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10, marginBottom: 28, maxWidth: 820 }}>
        {[
          { label: "Fillable Templates", count: templateCount, bg: tokens.colorBrandBackground2, fg: tokens.colorBrandForeground1 },
          { label: "Official Form Links", count: officialCount, bg: tokens.colorNeutralBackground3, fg: tokens.colorNeutralForeground1 },
          { label: "Reference Checklists", count: referenceCount, bg: tokens.colorNeutralBackground4, fg: tokens.colorNeutralForeground2 },
          { label: "Practice Areas", count: DOCUMENT_CATEGORIES.length, bg: tokens.colorNeutralBackground3, fg: tokens.colorNeutralForeground1 },
        ].map((s) => (
          <div key={s.label} style={{ padding: "12px 16px", background: s.bg, borderRadius: 8, textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.fg }}>{s.count}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: s.fg }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Search</div>
          <Input
            contentBefore={<Search24Regular style={{ fontSize: 16 }} />}
            placeholder="Title, statute, keyword…"
            value={search}
            onChange={(_, d) => setSearch(d.value)}
            style={{ width: 240 }}
          />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Category</div>
          <Dropdown
            value={category}
            selectedOptions={[category]}
            onOptionSelect={(_, d) => setCategory(d.optionValue ?? "All Categories")}
            style={{ minWidth: 220 }}
          >
            <Option value="All Categories">All Categories</Option>
            {DOCUMENT_CATEGORIES.map((c) => (
              <Option key={c} value={c} text={c}>{c} ({categoryCounts[c] ?? 0})</Option>
            ))}
          </Dropdown>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Type</div>
          <Dropdown
            value={docType === "All Types" ? "All Types" : typeConfig[docType as DocumentType]?.label ?? "All Types"}
            selectedOptions={[docType]}
            onOptionSelect={(_, d) => setDocType(d.optionValue ?? "All Types")}
            style={{ minWidth: 150 }}
          >
            <Option value="All Types">All Types</Option>
            <Option value="template">Templates</Option>
            <Option value="official-link">Official Links</Option>
            <Option value="reference">References</Option>
          </Dropdown>
        </div>
        {(search || category !== "All Categories" || docType !== "All Types") && (
          <div style={{ alignSelf: "flex-end" }}>
            <span
              onClick={() => { setSearch(""); setCategory("All Categories"); setDocType("All Types") }}
              style={{ fontSize: 13, color: tokens.colorBrandForeground1, cursor: "pointer", textDecoration: "underline" }}
            >
              Clear filters
            </span>
          </div>
        )}
      </div>

      <div style={{ fontSize: 13, color: tokens.colorNeutralForeground3, marginBottom: 16 }}>
        Showing {filtered.length} of {DOCUMENT_CATALOG.length} documents
      </div>

      {/* Document grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12, marginBottom: 40 }}>
        {filtered.map((doc) => {
          const cfg = typeConfig[doc.type]
          const inner = (
            <Card
              style={{
                height: "100%",
                cursor: "pointer",
                textDecoration: "none",
                boxSizing: "border-box",
                border: `1px solid ${tokens.colorNeutralStroke2}`,
              }}
            >
              <CardHeader
                image={<span style={{ color: tokens.colorBrandForeground1, fontSize: 20 }}>{cfg.icon}</span>}
                header={
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: tokens.colorNeutralForeground1, marginBottom: 2 }}>
                      {doc.title}
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 4 }}>
                      <Badge color={cfg.color} appearance="tint" size="small">{cfg.label}</Badge>
                      <Badge color="subtle" appearance="outline" size="small">{doc.category}</Badge>
                    </div>
                  </div>
                }
                description={
                  <div>
                    {doc.statute && (
                      <div style={{ fontSize: 11, color: tokens.colorNeutralForeground3, marginBottom: 4, fontFamily: "monospace" }}>
                        {doc.statute}
                      </div>
                    )}
                    <Body1 style={{ fontSize: 12, color: tokens.colorNeutralForeground2, lineHeight: 1.5 }}>
                      {doc.description.length > 120 ? doc.description.slice(0, 120) + "…" : doc.description}
                    </Body1>
                  </div>
                }
              />
            </Card>
          )

          if (doc.type === "official-link" && doc.officialUrl) {
            return (
              <a key={doc.id} href={doc.officialUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                {inner}
              </a>
            )
          }

          return (
            <Link key={doc.id} to={`/documents/${doc.id}`} style={{ textDecoration: "none" }}>
              {inner}
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "48px 24px", color: tokens.colorNeutralForeground3 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
          <Body1>No documents match your filters. Try clearing the search or changing the category.</Body1>
        </div>
      )}

      {/* Category overview */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Browse by Practice Area</Subtitle1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
        {DOCUMENT_CATEGORIES.map((cat) => (
          <div
            key={cat}
            onClick={() => { setCategory(cat); setSearch(""); setDocType("All Types") }}
            style={{
              padding: "10px 14px",
              background: category === cat ? tokens.colorBrandBackground2 : tokens.colorNeutralBackground2,
              border: `1px solid ${category === cat ? tokens.colorBrandStroke1 : tokens.colorNeutralStroke2}`,
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ fontWeight: category === cat ? 700 : 400, fontSize: 13, color: tokens.colorNeutralForeground1 }}>
              {cat}
            </div>
            <Badge color={category === cat ? "brand" : "subtle"} appearance="filled" size="small">
              {categoryCounts[cat] ?? 0}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
