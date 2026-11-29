import {
  Badge,
  Body1,
  Card,
  CardHeader,
  MessageBar,
  MessageBarBody,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import {
  Globe24Regular,
  Map24Regular,
  Star24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"
import { TEXAS_COUNTIES } from "../../data/statewide"

const verified = TEXAS_COUNTIES.filter((c) => c.coverageStatus === "verified").length
const priorityStub = TEXAS_COUNTIES.filter((c) => c.coverageStatus === "priority-stub").length
const stub = TEXAS_COUNTIES.filter((c) => c.coverageStatus === "stub").length

const modules = [
  {
    title: "County Directory",
    description: `All 254 Texas counties — searchable by name and region. ${verified} verified, ${priorityStub} priority stub, ${stub} indexed only.`,
    path: "/statewide/counties",
    icon: <Map24Regular />,
  },
  {
    title: "Tarrant County",
    description: "Priority stub profile — Fort Worth / Tarrant County. MHMR of Tarrant County, JPS Health Network, Probate Courts, CIT.",
    path: "/statewide/tarrant",
    icon: <Star24Regular />,
    badge: "Priority",
  },
  {
    title: "Official Fallback Resources",
    description: "DSHS LMHA directory, OCA mental health courts, Texas 211, SAMHSA locator — for counties without a verified TMHL profile.",
    path: "/statewide/counties#fallbacks",
    icon: <Globe24Regular />,
  },
]

const lmhaExamples = [
  { region: "DFW / North Texas", lmha: "Metrocare (Dallas) · MHMR of Tarrant County (Fort Worth) · Collin County MHMR" },
  { region: "Houston / Southeast TX", lmha: "Harris Center for MH and IDD · Gulf Coast Center · Tri-County BHSD" },
  { region: "Central Texas / Austin", lmha: "Austin Travis County Integral Care (ATCIC) · Bluebonnet Trails Community Services" },
  { region: "San Antonio", lmha: "Center for Health Care Services (CHCS)" },
  { region: "El Paso", lmha: "Emergence Health Network" },
  { region: "Lubbock / South Plains", lmha: "StarCare Specialty Health System" },
  { region: "Amarillo / Panhandle", lmha: "Texas Panhandle MHMR" },
  { region: "Rio Grande Valley", lmha: "Tropical Texas Behavioral Health · Border Region MHMR" },
  { region: "Wichita Falls", lmha: "Helen Farabee Centers" },
  { region: "Abilene", lmha: "Betty Hardwick Center" },
  { region: "Waco / Central", lmha: "Heart of Texas MHMR" },
  { region: "Permian Basin", lmha: "Permian Basin MHMR" },
]

export default function StatewideHubPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <span>Statewide Texas</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="brand" appearance="filled">Statewide Texas</Badge>
        <Badge color="success" appearance="tint">254 Counties Indexed</Badge>
        <Badge color="warning" appearance="tint">Most Counties — Stub Only</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Statewide Texas Resource Center</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 820 }}>
        All 254 Texas counties are indexed. Dallas County and Harris County have full verified profiles.
        Tarrant County has a priority stub profile. All other counties show name and region only — no verified
        local contacts or procedures. Official fallback resources are provided for every county.
        A fully populated verified 254-county directory is a long-term content target.
      </Body1>

      {/* Coverage summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24, maxWidth: 600 }}>
        {[
          { label: "Verified Profiles", count: verified, color: tokens.colorPaletteGreenBackground2, textColor: tokens.colorPaletteGreenForeground1 },
          { label: "Priority Stubs", count: priorityStub, color: tokens.colorPaletteYellowBackground1, textColor: tokens.colorPaletteYellowForeground1 },
          { label: "Name Only", count: stub, color: tokens.colorNeutralBackground3, textColor: tokens.colorNeutralForeground3 },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              padding: "14px 16px",
              background: s.color,
              borderRadius: 8,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: s.textColor }}>{s.count}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: s.textColor }}>{s.label}</div>
          </div>
        ))}
      </div>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 820 }}>
        <MessageBarBody>
          <strong>Coverage Limitation.</strong> Only Dallas and Harris Counties have source-backed verified profiles.
          All other county information is either a priority stub (Tarrant) or name-only index entry.
          Use official DSHS, OCA, and Texas 211 resources for counties without a TMHL profile.
        </MessageBarBody>
      </MessageBar>

      {/* Module cards */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Statewide Modules</Subtitle1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, marginBottom: 32 }}>
        {modules.map((mod) => (
          <Link key={mod.path} to={mod.path} style={{ textDecoration: "none" }}>
          <Card
            style={{ cursor: "pointer" }}
          >
            <CardHeader
              image={<span style={{ color: tokens.colorBrandForeground1, fontSize: 22 }}>{mod.icon}</span>}
              header={
                <div style={{ fontWeight: 600, fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
                  {mod.title}
                  {mod.badge && <Badge color="important" appearance="tint" size="small">{mod.badge}</Badge>}
                </div>
              }
              description={<Body1 style={{ color: tokens.colorNeutralForeground2 }}>{mod.description}</Body1>}
            />
          </Card>
          </Link>
        ))}
      </div>

      {/* LMHA quick reference */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Texas LMHA Quick Reference</Subtitle1>
      <Body1 style={{ color: tokens.colorNeutralForeground3, display: "block", marginBottom: 10, fontSize: 13, fontStyle: "italic" }}>
        Each Texas county is served by a Local Mental Health Authority (LMHA). LMHAs coordinate emergency
        detention, Art. 16.22 referrals, competency restoration, and community mental health services.
        Names below are unverified draft — confirm current LMHA for each county with DSHS.
      </Body1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 10, marginBottom: 32 }}>
        {lmhaExamples.map((lmha) => (
          <div
            key={lmha.region}
            style={{
              padding: "10px 14px",
              background: tokens.colorNeutralBackground2,
              borderRadius: 6,
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{lmha.region}</div>
            <Body1 style={{ fontSize: 12, color: tokens.colorNeutralForeground2 }}>{lmha.lmha}</Body1>
          </div>
        ))}
      </div>

      {/* How to find local resources */}
      <Subtitle1 style={{ display: "block", marginBottom: 10 }}>How to Find Resources for Any County</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 820 }}>
        {[
          ["Step 1 — Find the LMHA", "Go to DSHS LMHA directory (hhs.texas.gov) and search by county name. The LMHA is the starting point for crisis services, emergency detention referrals, and competency coordination."],
          ["Step 2 — Find the Mental Health Court", "Check OCA's mental health court listing (txcourts.gov). Not every county has a certified MH court — many use general probate or county courts for mental health applications."],
          ["Step 3 — Find the Probate or County Court", "Mental health applications under Ch. 574 HSC are filed in the county court, statutory county court, or district court with mental health jurisdiction. Contact the local district clerk for the correct court."],
          ["Step 4 — Crisis Line", "Call Texas 211 for immediate referral to local crisis services. 211 operates 24/7 statewide and can identify the local crisis responder for any county."],
          ["Step 5 — Contact Local Counsel", "For specific county procedures, local defense bars and the county public defender (if one exists) are the best source for verified current local practice."],
        ].map(([step, desc]) => (
          <div
            key={step}
            style={{
              padding: "12px 16px",
              background: tokens.colorNeutralBackground2,
              borderRadius: 8,
              display: "flex",
              gap: 12,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 13, color: tokens.colorBrandForeground1, minWidth: 180 }}>{step}</div>
            <Body1 style={{ fontSize: 13, color: tokens.colorNeutralForeground1 }}>{desc}</Body1>
          </div>
        ))}
      </div>
    </div>
  )
}
