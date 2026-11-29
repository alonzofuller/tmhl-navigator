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
  ArrowSplitRegular,
  Clipboard24Regular,
  Gavel24Regular,
  HeartPulse24Regular,
  PillRegular,
  Scales24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"

const modules = [
  {
    title: "Competency to Stand Trial",
    description: "Art. 46B CCP — informal inquiry, examination, hearing, and restoration procedures.",
    path: "/criminal/competency",
    icon: <Clipboard24Regular />,
  },
  {
    title: "Insanity Defense & NGRI",
    description: "Art. 46C CCP — defense elements, burden of proof, verdict, and post-verdict disposition.",
    path: "/criminal/insanity",
    icon: <Scales24Regular />,
  },
  {
    title: "Mental Health Bonds",
    description: "Art. 17.032 CCP — presumption of personal bond, MH bond conditions, and jail release.",
    path: "/criminal/bonds",
    icon: <Gavel24Regular />,
  },
  {
    title: "Criminal Medication",
    description: "Sell v. US, Art. 46B.086 — involuntary medication for competency and disposition.",
    path: "/criminal/medication",
    icon: <PillRegular />,
  },
  {
    title: "MH Diversion & PTI",
    description: "Specialty courts, pre-arrest CIT diversion, PTI, and jail diversion programs.",
    path: "/criminal/diversion",
    icon: <ArrowSplitRegular />,
  },
  {
    title: "Criminal Assessment",
    description: "Art. 16.22 CCP — magistrate inquiry, screening, and mental health evaluation referrals.",
    path: "/criminal/assessment",
    icon: <HeartPulse24Regular />,
  },
]

const keyStatutes = [
  { cite: "Art. 46B CCP", description: "Competency to Stand Trial — inquiry through restoration" },
  { cite: "Art. 46C CCP", description: "Insanity Defense — NGRI verdict and post-verdict commitment" },
  { cite: "Art. 17.032 CCP", description: "Personal Bond — MH presumption and conditions" },
  { cite: "Art. 16.22 CCP", description: "Magistrate inquiry — MH and IDD screening at arrest" },
  { cite: "Art. 17.49 CCP", description: "Mental health conditions of bond" },
  { cite: "Penal Code § 8.01", description: "Insanity as affirmative defense — cognitive standard" },
  { cite: "Gov't Code Ch. 125", description: "Specialty courts — mental health court authorization" },
  { cite: "HSC Ch. 574", description: "Involuntary medication — applies in criminal restoration context" },
]

export default function CriminalMHHubPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <span>Criminal Mental Health</span>
      </div>

      {/* Jurisdiction badges */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 46B / 46C CCP</Badge>
        <Badge color="warning" appearance="tint">DRAFT — Attorney Review Required</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Criminal Mental Health Law</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 20, maxWidth: 820 }}>
        Texas criminal mental health procedures governing competency to stand trial, the insanity defense,
        mental health bonds, involuntary medication in criminal proceedings, and mental health diversion.
        Criminal and civil commitment pathways are distinct — this module covers the criminal track under
        the Code of Criminal Procedure. For civil commitment (Ch. 574 HSC), see Civil Mental Health.
      </Body1>

      {/* Critical distinction */}
      <div style={{
        background: tokens.colorPaletteRedBackground1,
        border: `1px solid ${tokens.colorPaletteRedBorder1}`,
        borderRadius: 8,
        padding: "14px 18px",
        marginBottom: 20,
        maxWidth: 820,
      }}>
        <div style={{ fontWeight: 600, marginBottom: 6, color: tokens.colorPaletteRedForeground1 }}>
          Criminal vs. Civil Commitment — Distinct Pathways
        </div>
        <Body1 style={{ color: tokens.colorNeutralForeground1 }}>
          <strong>Criminal:</strong> Competency (Art. 46B) and NGRI (Art. 46C) are Code of Criminal Procedure
          proceedings. The court retains criminal jurisdiction. Restoration facilities are DSHS-operated or
          jail-based. Commitment is time-limited to the maximum sentence for the offense.
          <br /><br />
          <strong>Civil:</strong> Involuntary commitment under HSC Ch. 574 is a separate civil proceeding.
          The county attorney (or in some counties the DA) files the application. Different courts, timelines,
          and rights apply. A defendant may be subject to both tracks simultaneously in some circumstances.
        </Body1>
      </div>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 820 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> All procedural information is unverified draft content.
          Texas criminal mental health law involves complex intersecting statutes; confirm current law and local
          practice with qualified Texas criminal defense counsel before professional reliance.
        </MessageBarBody>
      </MessageBar>

      {/* Module cards */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Criminal MH Modules</Subtitle1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: 16,
        marginBottom: 32,
      }}>
        {modules.map((mod) => (
          <Link key={mod.path} to={mod.path} style={{ textDecoration: "none" }}>
          <Card
            style={{ cursor: "pointer" }}
          >
            <CardHeader
              image={<span style={{ color: tokens.colorBrandForeground1, fontSize: 22 }}>{mod.icon}</span>}
              header={<div style={{ fontWeight: 600, fontSize: 15 }}>{mod.title}</div>}
              description={<Body1 style={{ color: tokens.colorNeutralForeground2 }}>{mod.description}</Body1>}
            />
          </Card>
          </Link>
        ))}
      </div>

      {/* Key statutes */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Key Criminal MH Statutes</Subtitle1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: 10,
        marginBottom: 32,
      }}>
        {keyStatutes.map((s) => (
          <div
            key={s.cite}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 14px",
              background: tokens.colorNeutralBackground2,
              borderRadius: 6,
              alignItems: "flex-start",
            }}
          >
            <div style={{
              fontFamily: "monospace",
              fontWeight: 700,
              fontSize: 12,
              color: tokens.colorBrandForeground1,
              whiteSpace: "nowrap",
              minWidth: 120,
            }}>
              {s.cite}
            </div>
            <Body1 style={{ color: tokens.colorNeutralForeground1, fontSize: 13 }}>{s.description}</Body1>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Related Resources</Subtitle1>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {[
          { label: "Civil Commitment (Ch. 574)", path: "/civil" },
          { label: "Dallas Criminal MH Resources", path: "/dallas/diversion" },
          { label: "Harris County Criminal Courts", path: "/harris/courts" },
          { label: "Statutes Reference", path: "/statutes" },
        ].map((link) => (
          <Link
            key={link.path}
            to={link.path}
            style={{
              padding: "6px 14px",
              background: tokens.colorNeutralBackground2,
              borderRadius: 6,
              textDecoration: "none",
              color: tokens.colorBrandForeground1,
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
