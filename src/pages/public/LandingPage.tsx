import { Button, makeStyles, tokens } from "@fluentui/react-components"
import {
  BookOpen24Regular,
  Building24Regular,
  DocumentText24Regular,
  Gavel24Regular,
  PeopleTeam24Regular,
  ShieldCheckmark24Regular,
} from "@fluentui/react-icons"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { IntroTour, shouldShowIntro } from "./IntroTour"
import { PublicLayout } from "../../components/layout/PublicLayout"
import { tmhlTokens } from "../../theme/tokens"

const useStyles = makeStyles({
  hero: {
    background: tmhlTokens.colorHero,
    borderTop: `3px solid ${tmhlTokens.colorGoldBright}`,
    color: "#FFFFFF",
    padding: "72px 32px 80px",
    "@media (max-width: 600px)": { padding: "48px 16px 56px" },
  },
  heroInner: { maxWidth: "1100px" },
  eyebrow: {
    color: tmhlTokens.colorGoldBright,
    fontSize: "12px",
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: "16px",
  },
  title: {
    fontSize: "44px",
    lineHeight: "52px",
    fontWeight: tokens.fontWeightSemibold,
    margin: "0 0 20px",
    "@media (max-width: 600px)": { fontSize: "32px", lineHeight: "40px" },
  },
  lead: {
    fontSize: "18px",
    lineHeight: "28px",
    color: "#D5DEE8",
    maxWidth: "720px",
    margin: "0 0 32px",
  },
  ctas: { display: "flex", gap: "12px", flexWrap: "wrap" },
  primary: {
    backgroundColor: "#C9A96E",
    color: "#14171C",
    border: "none",
    ":hover": { backgroundColor: "#D6BC86", color: "#14171C" },
  },
  secondary: {
    backgroundColor: "transparent",
    color: "#FFFFFF",
    border: "1px solid rgba(255,255,255,0.6)",
    ":hover": { backgroundColor: "rgba(255,255,255,0.08)", color: "#FFFFFF" },
  },
  section: { padding: "56px 32px", "@media (max-width: 600px)": { padding: "40px 16px" } },
  sectionAlt: { backgroundColor: tokens.colorNeutralBackground1 },
  h2: { fontSize: "26px", lineHeight: "34px", fontWeight: tokens.fontWeightSemibold, margin: "0 0 8px" },
  sub: { color: tokens.colorNeutralForeground2, fontSize: "15px", lineHeight: "24px", margin: "0 0 28px", maxWidth: "760px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" },
  card: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: "6px",
    padding: "24px",
  },
  cardIcon: { color: "var(--tmhl-accent)", marginBottom: "12px" },
  h3: { fontSize: "16px", fontWeight: tokens.fontWeightSemibold, margin: "0 0 6px" },
  body: { color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "22px", margin: 0 },
  two: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" },
  list: { margin: 0, paddingLeft: "20px", color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "26px" },
  roles: { color: tokens.colorNeutralForeground2, fontSize: "15px", lineHeight: "26px", margin: 0 },
})

const FEATURES = [
  { icon: <Gavel24Regular />, title: "Civil commitment", body: "Emergency detention, protective custody, court-ordered services, hearings and medication orders under the Texas Health and Safety Code." },
  { icon: <BookOpen24Regular />, title: "Criminal mental health", body: "Competency to stand trial, insanity, bonds, diversion and assessment under the Code of Criminal Procedure." },
  { icon: <PeopleTeam24Regular />, title: "Attorney access", body: "Step-by-step guidance for reaching a client in a facility, identifying the case, and handling HIPAA refusals." },
  { icon: <Building24Regular />, title: "County centers", body: "In-depth Dallas and Harris County centers with courts, crisis teams and contacts, plus a statewide directory of all 254 counties." },
  { icon: <DocumentText24Regular />, title: "Forms and documents", body: "Reference forms and templates organized by procedure, with statutory citations." },
  { icon: <ShieldCheckmark24Regular />, title: "Patient rights", body: "A plain-language summary of the rights of people receiving mental health services in Texas." },
]

export default function LandingPage() {
  const styles = useStyles()
  const navigate = useNavigate()
  const [intro, setIntro] = useState(shouldShowIntro)
  if (intro) return <IntroTour onDone={() => setIntro(false)} />
  return (
    <PublicLayout>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>Texas Mental Health Law Navigator</div>
          <h1 className={styles.title}>Texas mental health law, organized for the people who practice it.</h1>
          <p className={styles.lead}>
            A professional reference for attorneys, prosecutors, courts and clinicians. Find the statute, the procedure,
            the deadline and the right county contact in one place.
          </p>
          <div className={styles.ctas}>
            <Button size="large" className={styles.primary} onClick={() => navigate("/signup")}>
              Create a free account
            </Button>
            <Button size="large" className={styles.secondary} onClick={() => navigate("/signin")}>
              Sign in
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>What is inside</h2>
        <p className={styles.sub}>Six legal pathways, two county centers, a 254-county directory and a reference library, all cross-linked to the governing statutes.</p>
        <div className={styles.grid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.cardIcon}>{f.icon}</div>
              <h3 className={styles.h3}>{f.title}</h3>
              <p className={styles.body}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.two}>
          <div>
            <h2 className={styles.h2}>Who it is for</h2>
            <p className={styles.roles}>
              Defense and appointed counsel, prosecutors, judges and court staff, psychiatrists and clinicians, hospital
              staff, law enforcement and advocates who work with the Texas mental health system.
            </p>
          </div>
          <div>
            <h2 className={styles.h2}>What it is not</h2>
            <ul className={styles.list}>
              <li>Not a case management system. It stores no patient, client or case records.</li>
              <li>Not a live patient locator.</li>
              <li>Not legal advice. Content is in draft pending review by a qualified Texas attorney.</li>
              <li>Contact details may change. Confirm with official sources before relying on them.</li>
            </ul>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
