import {
  Badge,
  Body1,
  Dropdown,
  Input,
  MessageBar,
  MessageBarBody,
  Option,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import { Search24Regular } from "@fluentui/react-icons"
import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  OFFICIAL_FALLBACKS,
  TEXAS_COUNTIES,
  TEXAS_REGIONS,
  type CountyCoverageStatus,
} from "../../data/statewide"

const statusConfig: Record<CountyCoverageStatus, { label: string; color: "success" | "important" | "subtle"; badgeAppearance: "filled" | "tint" | "outline" }> = {
  "verified": { label: "Verified", color: "success", badgeAppearance: "tint" },
  "priority-stub": { label: "Priority Stub", color: "important", badgeAppearance: "tint" },
  "stub": { label: "Index Only", color: "subtle", badgeAppearance: "outline" },
}

export default function CountyDirectoryPage() {
  const [search, setSearch] = useState("")
  const [region, setRegion] = useState<string>("All Regions")
  const [status, setStatus] = useState<string>("All")

  const filtered = useMemo(() => {
    return TEXAS_COUNTIES.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.seat.toLowerCase().includes(search.toLowerCase())
      const matchRegion = region === "All Regions" || c.region === region
      const matchStatus =
        status === "All" ||
        (status === "verified" && c.coverageStatus === "verified") ||
        (status === "priority-stub" && c.coverageStatus === "priority-stub") ||
        (status === "stub" && c.coverageStatus === "stub")
      return matchSearch && matchRegion && matchStatus
    })
  }, [search, region, status])

  return (
    <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/statewide" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Statewide Texas</Link>
        {" › "}
        <span>County Directory</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="brand" appearance="filled">254 Counties</Badge>
        <Badge color="success" appearance="tint">2 Verified</Badge>
        <Badge color="important" appearance="tint">1 Priority Stub</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Texas County Directory</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        All 254 Texas counties indexed. Verified counties link to full TMHL profiles. Priority stubs have partial
        information. All others show county seat and region only — no verified contacts. Use the official
        fallback resources below for unverified counties.
      </Body1>

      <MessageBar intent="info" style={{ marginBottom: 20, maxWidth: 760 }}>
        <MessageBarBody>
          Index-only counties have no verified contacts or local procedures in TMHL Navigator.
          Use DSHS LMHA directory, OCA, and Texas 211 for those counties.
        </MessageBarBody>
      </MessageBar>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Search county or seat</div>
          <Input
            contentBefore={<Search24Regular style={{ fontSize: 16 }} />}
            placeholder="e.g. Tarrant, Fort Worth"
            value={search}
            onChange={(_, d) => setSearch(d.value)}
            style={{ width: 220 }}
          />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Region</div>
          <Dropdown
            value={region}
            selectedOptions={[region]}
            onOptionSelect={(_, d) => setRegion(d.optionValue ?? "All Regions")}
            style={{ minWidth: 180 }}
          >
            <Option value="All Regions">All Regions</Option>
            {TEXAS_REGIONS.map((r) => (
              <Option key={r} value={r}>{r}</Option>
            ))}
          </Dropdown>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: tokens.colorNeutralForeground2 }}>Coverage</div>
          <Dropdown
            value={status === "All" ? "All Coverage Levels" : statusConfig[status as CountyCoverageStatus]?.label ?? "All"}
            selectedOptions={[status]}
            onOptionSelect={(_, d) => setStatus(d.optionValue ?? "All")}
            style={{ minWidth: 160 }}
          >
            <Option value="All">All Coverage Levels</Option>
            <Option value="verified">Verified Only</Option>
            <Option value="priority-stub">Priority Stubs</Option>
            <Option value="stub">Index Only</Option>
          </Dropdown>
        </div>
      </div>

      <div style={{ fontSize: 13, color: tokens.colorNeutralForeground3, marginBottom: 16 }}>
        Showing {filtered.length} of {TEXAS_COUNTIES.length} counties
      </div>

      {/* County grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: 10,
        marginBottom: 48,
      }}>
        {filtered.map((county) => {
          const cfg = statusConfig[county.coverageStatus]
          const content = (
            <div
              style={{
                padding: "12px 14px",
                background: county.coverageStatus === "verified"
                  ? tokens.colorPaletteGreenBackground1
                  : county.coverageStatus === "priority-stub"
                    ? tokens.colorPaletteYellowBackground1
                    : tokens.colorNeutralBackground2,
                border: `1px solid ${
                  county.coverageStatus === "verified"
                    ? tokens.colorPaletteGreenBorder1
                    : county.coverageStatus === "priority-stub"
                      ? tokens.colorPaletteYellowBorder1
                      : tokens.colorNeutralStroke2
                }`,
                borderRadius: 8,
                textDecoration: "none",
                display: "block",
                height: "100%",
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: tokens.colorNeutralForeground1 }}>
                  {county.name} County
                </div>
                <Badge color={cfg.color} appearance={cfg.badgeAppearance} size="small">{cfg.label}</Badge>
              </div>
              <div style={{ fontSize: 12, color: tokens.colorNeutralForeground3, marginBottom: county.notes ? 6 : 0 }}>
                {county.seat} · {county.region}
              </div>
              {county.notes && (
                <div style={{ fontSize: 11, color: tokens.colorNeutralForeground2, fontStyle: "italic", lineHeight: 1.4 }}>
                  {county.notes}
                </div>
              )}
            </div>
          )

          return county.path ? (
            <Link key={county.name} to={county.path} style={{ textDecoration: "none" }}>
              {content}
            </Link>
          ) : (
            <div key={county.name}>{content}</div>
          )
        })}
      </div>

      {/* Official fallbacks */}
      <div id="fallbacks">
        <Subtitle1 style={{ display: "block", marginBottom: 10 }}>
          Official Fallback Resources
        </Subtitle1>
        <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, fontSize: 13 }}>
          For any county without a verified TMHL profile, use these official Texas and federal resources
          to find local mental health courts, LMHAs, crisis lines, and treatment providers.
        </Body1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12 }}>
          {OFFICIAL_FALLBACKS.map((fb) => (
            <div
              key={fb.name}
              style={{
                padding: "14px 16px",
                background: tokens.colorNeutralBackground2,
                border: `1px solid ${tokens.colorNeutralStroke2}`,
                borderRadius: 8,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{fb.name}</div>
              <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground1, display: "block", marginBottom: 8 }}>
                {fb.description}
              </Body1>
              <a
                href={fb.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 12, color: tokens.colorBrandForeground1, wordBreak: "break-all" }}
              >
                {fb.url}
              </a>
              <div style={{ fontSize: 11, color: tokens.colorNeutralForeground3, fontStyle: "italic", marginTop: 6 }}>
                {fb.verificationNote}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
