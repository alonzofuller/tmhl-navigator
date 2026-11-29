import { Button, makeStyles, tokens } from "@fluentui/react-components"
import type { ReactNode } from "react"
import { Link, useNavigate } from "react-router-dom"
import CompassStar from "../../assets/compass-star.svg?react"
import { tmhlTokens } from "../../theme/tokens"

const useStyles = makeStyles({
  page: {
    minHeight: "100%",
    display: "flex",
    flexDirection: "column",
    backgroundColor: tokens.colorNeutralBackground2,
    color: tokens.colorNeutralForeground1,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    height: "60px",
    padding: "0 32px",
    backgroundColor: tmhlTokens.colorMidnightNavy,
    borderBottom: `1px solid ${tmhlTokens.colorHeaderBorder}`,
    "@media (max-width: 600px)": { padding: "0 16px" },
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    textDecoration: "none",
    color: "#FFFFFF",
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
  },
  logo: { width: "30px", height: "30px" },
  spacer: { flex: 1 },
  ghost: {
    color: "#FFFFFF",
    ":hover": { color: "#FFFFFF", backgroundColor: "rgba(255,255,255,0.08)" },
  },
  primary: {
    backgroundColor: "#C9A96E",
    color: "#14171C",
    border: "none",
    ":hover": { backgroundColor: "#D6BC86", color: "#14171C" },
  },
  main: { flex: 1, width: "100%" },
  footer: {
    padding: "24px 32px",
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase300,
    display: "flex",
    flexWrap: "wrap",
    gap: "8px 24px",
    justifyContent: "space-between",
  },
})

export function PublicLayout({ children, hideActions }: { children: ReactNode; hideActions?: boolean }) {
  const styles = useStyles()
  const navigate = useNavigate()
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand} aria-label="TMHL Navigator home">
          <CompassStar className={styles.logo} aria-hidden="true" focusable="false" />
          <span>TMHL Navigator</span>
        </Link>
        <div className={styles.spacer} />
        {!hideActions && (
          <>
            <Button appearance="subtle" className={styles.ghost} onClick={() => navigate("/signin")}>
              Sign in
            </Button>
            <Button className={styles.primary} onClick={() => navigate("/signup")}>
              Create account
            </Button>
          </>
        )}
      </header>
      <main className={styles.main} id="main-content">
        {children}
      </main>
      <footer className={styles.footer}>
        <span>Texas Mental Health Law Navigator. Legal information for professionals, not legal advice.</span>
        <span>Draft content pending review by a qualified Texas attorney.</span>
      </footer>
    </div>
  )
}
