import {
  Button,
  Input,
  makeStyles,
  tokens,
  Tooltip,
} from "@fluentui/react-components"
import {
  Navigation24Regular,
  Search24Regular,
  Settings24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"
import CompassStar from "../../assets/compass-star.svg?react"
import { tmhlTokens } from "../../theme/tokens"

interface AppHeaderProps {
  sidebarCollapsed: boolean
  onToggleSidebar: () => void
  onOpenSettings: () => void
}

const useStyles = makeStyles({
  header: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    paddingLeft: tokens.spacingHorizontalS,
    paddingRight: tokens.spacingHorizontalXL,
    height: "52px",
    backgroundColor: tmhlTokens.colorMidnightNavy,
    flexShrink: 0,
    borderBottom: `1px solid rgba(185,197,211,0.12)`,
    position: "relative",
    zIndex: 100,
  },
  menuBtn: {
    color: tmhlTokens.colorSlatesilver,
    minWidth: "36px",
    flexShrink: 0,
    ":hover": { color: tmhlTokens.colorWhite, backgroundColor: "rgba(185,197,211,0.1)" },
    ":focus-visible": { outlineColor: tmhlTokens.colorLegalGold },
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    textDecoration: "none",
    color: tmhlTokens.colorWhite,
    flexShrink: 0,
    padding: `4px ${tokens.spacingHorizontalXS}`,
    borderRadius: tokens.borderRadiusMedium,
    ":focus-visible": {
      outlineColor: tmhlTokens.colorLegalGold,
      outlineWidth: "2px",
      outlineStyle: "solid",
      outlineOffset: "2px",
    },
  },
  logo: {
    width: "30px",
    height: "30px",
    flexShrink: 0,
    "@media (prefers-reduced-motion: no-preference)": {
      transition: "transform 0.3s ease",
    },
    ":hover": {
      transform: "rotate(15deg)",
    },
  },
  brandName: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    color: tmhlTokens.colorWhite,
    letterSpacing: "0.01em",
    whiteSpace: "nowrap",
    "@media (max-width: 600px)": { display: "none" },
  },
  divider: {
    width: "1px",
    height: "24px",
    backgroundColor: "rgba(185,197,211,0.25)",
    flexShrink: 0,
    "@media (max-width: 600px)": { display: "none" },
  },
  searchWrap: {
    flex: 1,
    maxWidth: "520px",
    "@media (max-width: 600px)": { maxWidth: "100%", flex: 1 },
  },
  searchInput: {
    backgroundColor: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(185,197,211,0.2)",
    color: tmhlTokens.colorWhite,
    "::placeholder": { color: "rgba(185,197,211,0.6)" },
    ":focus-within": {
      border: `1px solid ${tmhlTokens.colorLegalGold}`,
      backgroundColor: "rgba(255,255,255,0.12)",
    },
  },
  spacer: { flex: 1 },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    flexShrink: 0,
  },
  actionBtn: {
    color: tmhlTokens.colorSlatesilver,
    ":hover": { color: tmhlTokens.colorWhite, backgroundColor: "rgba(185,197,211,0.1)" },
    ":focus-visible": { outlineColor: tmhlTokens.colorLegalGold },
  },
})

export function AppHeader({ sidebarCollapsed, onToggleSidebar, onOpenSettings }: AppHeaderProps) {
  const styles = useStyles()

  return (
    <header className={styles.header} role="banner">
      {/* Skip to content — first focusable element */}
      <a className="skip-to-content" href="#main-content">
        Skip to content
      </a>

      <Tooltip
        content={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
        relationship="label"
      >
        <Button
          appearance="subtle"
          icon={<Navigation24Regular />}
          onClick={onToggleSidebar}
          className={styles.menuBtn}
          aria-label={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
          aria-expanded={!sidebarCollapsed}
          aria-controls="sidebar-nav"
        />
      </Tooltip>

      <Link to="/" className={styles.brand} aria-label="TMHL Navigator — go to dashboard">
        <CompassStar
          className={styles.logo}
          aria-hidden="true"
          focusable="false"
        />
        <span className={styles.brandName}>TMHL Navigator</span>
      </Link>

      <div className={styles.divider} aria-hidden="true" />

      <div className={styles.searchWrap}>
        <Input
          className={styles.searchInput}
          placeholder="Search procedures, statutes, forms, contacts…"
          contentBefore={<Search24Regular style={{ color: tmhlTokens.colorSlatesilver }} />}
          aria-label="Search TMHL Navigator"
          style={{ width: "100%" }}
        />
      </div>

      <div className={styles.spacer} aria-hidden="true" />

      <div className={styles.actions}>
        <Tooltip content="Settings &amp; theme" relationship="label">
          <Button
            appearance="subtle"
            icon={<Settings24Regular />}
            onClick={onOpenSettings}
            className={styles.actionBtn}
            aria-label="Open settings"
          />
        </Tooltip>
      </div>
    </header>
  )
}
