import {
  Badge,
  Button,
  Card,
  CardHeader,
  makeStyles,
  Text,
  Title1,
  Title2,
  tokens,
} from "@fluentui/react-components"
import {
  ArrowRight24Regular,
  BookGlobe24Regular,
  Briefcase24Regular,
  Building24Regular,
  Document24Regular,
  Map24Regular,
  Scales24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"
import { tmhlTokens } from "../theme/tokens"

const useStyles = makeStyles({
  page: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  hero: {
    marginBottom: tokens.spacingVerticalXXL,
  },
  heroTitle: {
    color: tokens.colorNeutralForeground1,
    marginBottom: tokens.spacingVerticalS,
  },
  heroSub: {
    color: tokens.colorNeutralForeground2,
    maxWidth: "680px",
  },
  goldAccent: {
    color: tmhlTokens.colorLegalGold,
  },
  section: {
    marginBottom: tokens.spacingVerticalXXL,
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalL,
    color: tokens.colorNeutralForeground1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: tokens.spacingVerticalL,
  },
  card: {
    cursor: "pointer",
    transition: "box-shadow 0.15s",
    ":hover": {
      boxShadow: tokens.shadow8,
    },
    "@media (prefers-reduced-motion: reduce)": {
      transition: "none",
    },
  },
  cardIconRow: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalS,
  },
  cardIcon: {
    color: tmhlTokens.colorLegalGold,
  },
  cardBody: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    marginBottom: tokens.spacingVerticalM,
  },
  cardFooter: {
    display: "flex",
    justifyContent: "flex-end",
  },
  disclaimer: {
    marginTop: tokens.spacingVerticalXXL,
    padding: tokens.spacingVerticalM,
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    borderLeft: `4px solid ${tmhlTokens.colorLegalGold}`,
  },
  disclaimerText: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
})

const QUICK_ACCESS = [
  {
    title: "Dallas County",
    description: "SET program, MH courts, PR bonds, Dallas Deflects, Metrocare, local procedures.",
    icon: <Building24Regular />,
    path: "/dallas",
    badge: "Flagship",
  },
  {
    title: "Harris County",
    description: "Probate Court No. 3, HCPC, Harris Center, emergency warrants, OPC packet.",
    icon: <Building24Regular />,
    path: "/harris",
    badge: "Flagship",
  },
  {
    title: "Statewide Texas",
    description: "All 254 counties, general Texas statutory procedures, Tarrant priority profile.",
    icon: <BookGlobe24Regular />,
    path: "/statewide",
    badge: "254 Counties",
  },
  {
    title: "Procedure Navigator",
    description: "Choose county, role, and matter type — route to the applicable procedure.",
    icon: <Map24Regular />,
    path: "/navigator",
  },
  {
    title: "Attorney Access Center",
    description: "Six scenarios for entering a proceeding: unknown ID, prior counsel, HIPAA refusal, and more.",
    icon: <Briefcase24Regular />,
    path: "/attorney",
  },
  {
    title: "Civil Commitment",
    description: "Chapters 572–574, 576: emergency detention, warrants, hearings, medication, discharge.",
    icon: <Scales24Regular />,
    path: "/civil",
  },
  {
    title: "Criminal Mental Health",
    description: "Competency, NGRI, criminal diversion, mental health bonds, Art. 16.22.",
    icon: <Scales24Regular />,
    path: "/criminal",
  },
  {
    title: "Forms & Documents",
    description: "56 templates — representation letters, records requests, motions, checklists.",
    icon: <Document24Regular />,
    path: "/documents",
  },
]

export function Dashboard() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Title1 className={styles.heroTitle}>
          Texas Mental Health{" "}
          <span className={styles.goldAccent}>Law Navigator</span>
        </Title1>
        <Text className={styles.heroSub} as="p">
          Professional legal knowledge, procedure navigation, and practice resources at the intersection
          of mental health, civil, and criminal law — for attorneys, courts, and healthcare professionals.
        </Text>
      </div>

      <section className={styles.section} aria-labelledby="quick-access-heading">
        <Title2 id="quick-access-heading" className={styles.sectionTitle}>
          Quick Access
        </Title2>
        <div className={styles.grid}>
          {QUICK_ACCESS.map((item) => (
            <Card
              key={item.path}
              className={styles.card}
              role="article"
            >
              <CardHeader
                header={
                  <div className={styles.cardIconRow}>
                    <span className={styles.cardIcon} aria-hidden="true">{item.icon}</span>
                    <Text weight="semibold">{item.title}</Text>
                    {item.badge && (
                      <Badge appearance="tint" color="brand" size="small">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                }
              />
              <Text as="p" className={styles.cardBody}>{item.description}</Text>
              <div className={styles.cardFooter}>
                <Button
                  as={Link as unknown as "button"}
                  // @ts-expect-error react-router Link as Fluent Button
                  to={item.path}
                  appearance="subtle"
                  iconPosition="after"
                  icon={<ArrowRight24Regular />}
                  size="small"
                >
                  Open
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className={styles.disclaimer} role="note">
        <Text className={styles.disclaimerText} as="p">
          <strong>Legal reference only — not legal advice.</strong> Content is provided for professional
          reference and may be in draft status pending attorney review. Verify all statutes, contacts,
          and procedures against current official sources before relying on this information.
          Content marked <em>draft</em> or <em>pending review</em> has not been verified by a
          licensed Texas attorney.
        </Text>
      </div>
    </div>
  )
}
