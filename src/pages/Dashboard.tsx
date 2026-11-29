import {
  Button,
  Card,
  makeStyles,
  Text,
  tokens,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import {
  ArrowRight24Regular,
  BookGlobe24Regular,
  Briefcase24Regular,
  Building24Regular,
  Document24Regular,
  Info24Regular,
  Map24Regular,
  Scales24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"
import { tmhlTokens } from "../theme/tokens"

const useStyles = makeStyles({
  page: {
    maxWidth: "100%",
    margin: "0 auto",
  },

  // ── Hero banner ──────────────────────────────────────────────────────────
  heroBanner: {
    background: tmhlTokens.colorHero,
    border: `1px solid ${tmhlTokens.colorHeroBorder}`,
    borderTop: `3px solid ${tmhlTokens.colorGoldBright}`,
    borderRadius: tokens.borderRadiusLarge,
    padding: `${tokens.spacingVerticalXXL} ${tokens.spacingHorizontalXXL}`,
    marginBottom: tokens.spacingVerticalXXL,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: tokens.spacingHorizontalL,
    position: "relative",
    overflow: "hidden",
  },
  heroContent: {
    flex: 1,
    minWidth: 0,
  },
  heroLabel: {
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: tmhlTokens.colorGoldBright,
    display: "block",
    marginBottom: tokens.spacingVerticalS,
  },
  heroTitle: {
    fontSize: "2rem",
    fontWeight: tokens.fontWeightBold,
    color: "#ffffff",
    lineHeight: "1.2",
    marginBottom: tokens.spacingVerticalM,
  },
  heroSub: {
    color: "rgba(255,255,255,0.75)",
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    display: "block",
    marginTop: 0,
    marginBottom: tokens.spacingVerticalXXL,
    maxWidth: "680px",
  },
  heroActions: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
  },
  heroPrimaryBtn: {
    backgroundColor: "#C9A96E",
    color: "#14171C",
    fontWeight: tokens.fontWeightSemibold,
    border: "none",
    ":hover": {
      backgroundColor: "#D6BC86",
      color: "#14171C",
    },
    ":hover:active": {
      backgroundColor: "#B8955A",
      color: "#14171C",
    },
  },
  heroSecondaryBtn: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "1px solid rgba(255,255,255,0.35)",
    ":hover": {
      backgroundColor: "rgba(255,255,255,0.08)",
      color: "#ffffff",
    },
    ":hover:active": {
      backgroundColor: "rgba(255,255,255,0.14)",
      color: "#ffffff",
    },
  },
  heroStar: {
    flexShrink: 0,
    width: "140px",
    height: "140px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "@media (max-width: 600px)": {
      display: "none",
    },
  },

  // ── Disclaimer ───────────────────────────────────────────────────────────
  disclaimer: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM}`,
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    marginBottom: tokens.spacingVerticalXXL,
    alignItems: "flex-start",
  },
  disclaimerIcon: {
    color: tokens.colorNeutralForeground3,
    flexShrink: 0,
    marginTop: "2px",
  },
  disclaimerText: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },

  // ── Sections ─────────────────────────────────────────────────────────────
  section: {
    marginBottom: tokens.spacingVerticalXXL,
  },
  sectionHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: tokens.spacingVerticalL,
  },
  sectionTitle: {
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  viewAll: {
    fontSize: tokens.fontSizeBase200,
    color: tmhlTokens.colorLegalGold,
    textDecoration: "none",
    ":hover": { textDecoration: "underline" },
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: tokens.spacingVerticalL,
    "@media (max-width: 1100px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" },
    "@media (max-width: 700px)": { gridTemplateColumns: "1fr" },
  },

  // ── Cards ─────────────────────────────────────────────────────────────────
  card: {
    display: "flex",
    flexDirection: "column",
    padding: tokens.spacingVerticalL,
    gap: tokens.spacingVerticalS,
    cursor: "pointer",
    transition: "box-shadow 0.15s",
    ":hover": { boxShadow: tokens.shadow8 },
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  },
  cardIconRow: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalXS,
  },
  cardIcon: { color: tmhlTokens.colorLegalGold },
  cardTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground1,
  },
  cardBody: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    flex: 1,
  },
  cardLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    marginTop: tokens.spacingVerticalS,
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
    color: tmhlTokens.colorLegalGold,
    textDecoration: "none",
    ":hover": { textDecoration: "underline" },
  },
  cardSteps: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground3,
    marginTop: tokens.spacingVerticalXS,
  },
})

// ── Star SVG ──────────────────────────────────────────────────────────────────
function StarEmblem() {
  return (
    <svg viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">
      <circle cx="70" cy="70" r="66" fill="none" stroke="rgba(214,188,134,0.35)" strokeWidth="1" />
      <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(214,188,134,0.18)" strokeWidth="1" />
      <polygon
        points="70,20 83,55 120,55 91,76 102,111 70,90 38,111 49,76 20,55 57,55"
        fill="none"
        stroke={tmhlTokens.colorGoldBright}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="70,35 79,58 104,58 84,72 91,95 70,81 49,95 56,72 36,58 61,58"
        fill="rgba(214,188,134,0.14)"
        stroke="none"
      />
    </svg>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const JURISDICTIONS = [
  {
    title: "Dallas County",
    description: "Civil commitment, SET, mental health bonds, court contacts and referrals.",
    icon: <Building24Regular />,
    path: "/dallas",
    linkLabel: "Explore Dallas",
  },
  {
    title: "Harris County",
    description: "Probate mental health division, HCPC, warrant and OPC documents.",
    icon: <Building24Regular />,
    path: "/harris",
    linkLabel: "Explore Harris",
  },
  {
    title: "Statewide Texas",
    description: "County directory, statewide law and behavioral health resources.",
    icon: <BookGlobe24Regular />,
    path: "/statewide",
    linkLabel: "Explore 254 counties",
  },
]

const PATHWAYS = [
  {
    title: "Voluntary admission & discharge",
    description: "Consent, admission, rights, and transition to court-ordered care.",
    icon: <Document24Regular />,
    path: "/civil/voluntary-admission",
    steps: 5,
  },
  {
    title: "Emergency detention",
    description: "Identify legal authority, transport, preliminary examination and release.",
    icon: <Scales24Regular />,
    path: "/civil/emergency-detention",
    steps: 5,
  },
  {
    title: "Involuntary civil commitment",
    description: "Chapter 574 application, protective custody, hearings and treatment orders.",
    icon: <Scales24Regular />,
    path: "/civil/involuntary-commitment",
    steps: 6,
  },
  {
    title: "Competency (Art. 46B)",
    description: "Competency to stand trial, evaluation, restoration, and hearing procedures.",
    icon: <Scales24Regular />,
    path: "/criminal/competency",
    steps: 6,
  },
  {
    title: "Attorney access center",
    description: "Six scenarios: unknown patient ID, HIPAA refusal, appointed counsel, and more.",
    icon: <Briefcase24Regular />,
    path: "/attorney",
    steps: 6,
  },
  {
    title: "Procedure navigator",
    description: "Choose county, role, and matter type to route to the applicable procedure.",
    icon: <Map24Regular />,
    path: "/navigator",
    steps: null,
  },
]

export function Dashboard() {
  const styles = useStyles()

  return (
    <div className={styles.page}>

      {/* ── Hero banner ── */}
      <div className={`${styles.heroBanner} tmhl-sticky-hero`} role="banner">
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>Professional Legal Reference</span>
          <div className={styles.heroTitle}>Find the right legal pathway.</div>
          <Text as="p" className={styles.heroSub}>
            From civil commitment and emergency detention to criminal mental health diversion
            and attorney access, explore procedures without creating a case or patient record.
          </Text>
          <div className={styles.heroActions}>
            <Button
              as={Link as unknown as "button"}
              // @ts-expect-error react-router Link as Fluent Button
              to="/navigator"
              size="large"
              className={styles.heroPrimaryBtn}
            >
              Open procedure navigator
            </Button>
            <Button
              as={Link as unknown as "button"}
              // @ts-expect-error react-router Link as Fluent Button
              to="/attorney"
              size="large"
              className={styles.heroSecondaryBtn}
            >
              Attorney access center
            </Button>
          </div>
        </div>
        <div className={styles.heroStar} aria-hidden="true">
          <StarEmblem />
        </div>
      </div>

      {/* ── Disclaimer ── */}
      <div className={styles.disclaimer} role="note" aria-label="Preview disclaimer">
        <Info24Regular className={styles.disclaimerIcon} />
        <Text as="p" className={styles.disclaimerText}>
          Preview content is not attorney-approved. Source materials include historical documents;
          verify legal deadlines and local requirements before use.
        </Text>
      </div>

      {/* ── Jurisdiction centers ── */}
      <section className={styles.section} aria-labelledby="jurisdictions-heading">
        <div className={styles.sectionHeader}>
          <span id="jurisdictions-heading" className={styles.sectionTitle}>Jurisdiction centers</span>
        </div>
        <div className={styles.grid3}>
          {JURISDICTIONS.map((j) => (
            <Card key={j.path} className={styles.card} role="article">
              <div className={styles.cardIconRow}>
                <span className={styles.cardIcon} aria-hidden="true">{j.icon}</span>
              </div>
              <Text className={styles.cardTitle}>{j.title}</Text>
              <Text as="p" className={styles.cardBody}>{j.description}</Text>
              <Link to={j.path} className={styles.cardLink}>
                {j.linkLabel} <ArrowRight24Regular style={{ width: 16, height: 16 }} />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Core legal pathways ── */}
      <section className={styles.section} aria-labelledby="pathways-heading">
        <div className={styles.sectionHeader}>
          <span id="pathways-heading" className={styles.sectionTitle}>Core legal pathways</span>
          <Link to="/navigator" className={styles.viewAll}>View all</Link>
        </div>
        <div className={styles.grid3}>
          {PATHWAYS.map((p) => (
            <Card key={p.path} className={styles.card} role="article">
              <div className={styles.cardIconRow}>
                <span className={styles.cardIcon} aria-hidden="true">{p.icon}</span>
              </div>
              <Text className={styles.cardTitle}>{p.title}</Text>
              <Text as="p" className={styles.cardBody}>{p.description}</Text>
              {p.steps && (
                <Text className={styles.cardSteps}>{p.steps} procedural steps</Text>
              )}
              <Link to={p.path} className={styles.cardLink}>
                Explore <ArrowRight24Regular style={{ width: 16, height: 16 }} />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Additional quick links ── */}
      <section className={styles.section} aria-labelledby="resources-heading">
        <div className={styles.sectionHeader}>
          <span id="resources-heading" className={styles.sectionTitle}>Reference library</span>
        </div>
        <div className={styles.grid3}>
          {[
            { title: "Statutes & authorities", description: "Texas Health & Safety Code, Code of Criminal Procedure, and related federal authorities.", icon: <Scales24Regular />, path: "/statutes" },
            { title: "Forms & documents", description: "56 templates — representation letters, records requests, motions, and practice checklists.", icon: <Document24Regular />, path: "/documents" },
            { title: "Courts & contacts", description: "Court, facility, and agency contacts for Dallas, Harris, and statewide Texas. Confirm with official sources before use.", icon: <Building24Regular />, path: "/statewide/counties" },
          ].map((r) => (
            <Card key={r.path} className={styles.card} role="article">
              <div className={styles.cardIconRow}>
                <span className={styles.cardIcon} aria-hidden="true">{r.icon}</span>
              </div>
              <Text className={styles.cardTitle}>{r.title}</Text>
              <Text as="p" className={styles.cardBody}>{r.description}</Text>
              <Link to={r.path} className={styles.cardLink}>
                Open <ArrowRight24Regular style={{ width: 16, height: 16 }} />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Footer note ── */}
      <div className={styles.disclaimer} role="note">
        <Info24Regular className={styles.disclaimerIcon} />
        <Text as="p" className={styles.disclaimerText}>
          <strong>Legal reference only — not legal advice.</strong> Content is provided for
          professional reference and may be in draft status pending attorney review. Verify all
          statutes, contacts, and procedures against current official sources before use.{" "}
          <Badge appearance="tint" color="warning" size="small">Draft content pending review</Badge>
        </Text>
      </div>

    </div>
  )
}

