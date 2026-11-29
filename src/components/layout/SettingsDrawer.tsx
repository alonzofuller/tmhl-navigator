import {
  Button,
  Divider,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  makeStyles,
  OverlayDrawer,
  Radio,
  RadioGroup,
  Text,
  tokens,
} from "@fluentui/react-components"
import { Dismiss24Regular, WeatherMoon24Regular, WeatherSunny24Regular } from "@fluentui/react-icons"
import type { ThemeMode } from "../../types"
import { tmhlTokens } from "../../theme/tokens"

interface SettingsDrawerProps {
  open: boolean
  onClose: () => void
  themeMode: ThemeMode
  onThemeChange: (mode: ThemeMode) => void
}

const useStyles = makeStyles({
  section: {
    marginBottom: tokens.spacingVerticalXL,
  },
  sectionLabel: {
    display: "block",
    marginBottom: tokens.spacingVerticalS,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
  },
  themeOption: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
  },
  swatchRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    marginTop: tokens.spacingVerticalS,
  },
  swatch: {
    width: "32px",
    height: "32px",
    borderRadius: tokens.borderRadiusCircular,
    border: `2px solid ${tokens.colorNeutralStroke2}`,
  },
  disclaimer: {
    padding: tokens.spacingVerticalS,
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    borderLeft: `3px solid ${tmhlTokens.colorLegalGold}`,
    marginTop: tokens.spacingVerticalXL,
  },
  disclaimerText: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground2,
  },
  version: {
    marginTop: tokens.spacingVerticalXL,
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase100,
  },
})

const THEME_OPTIONS: { value: ThemeMode; label: string; icon?: React.ReactElement }[] = [
  { value: "system", label: "System default" },
  { value: "light", label: "Light", icon: <WeatherSunny24Regular /> },
  { value: "dark", label: "Dark", icon: <WeatherMoon24Regular /> },
  { value: "high-contrast", label: "High contrast" },
]

export function SettingsDrawer({ open, onClose, themeMode, onThemeChange }: SettingsDrawerProps) {
  const styles = useStyles()

  return (
    <OverlayDrawer
      open={open}
      onOpenChange={(_, { open: o }) => { if (!o) onClose() }}
      position="end"
      size="small"
      aria-label="Settings"
    >
      <DrawerHeader>
        <DrawerHeaderTitle
          action={
            <Button
              appearance="subtle"
              icon={<Dismiss24Regular />}
              onClick={onClose}
              aria-label="Close settings"
            />
          }
        >
          Settings
        </DrawerHeaderTitle>
      </DrawerHeader>

      <DrawerBody>
        {/* Theme */}
        <div className={styles.section}>
          <Text as="span" className={styles.sectionLabel}>Appearance</Text>
          <RadioGroup
            value={themeMode}
            onChange={(_, data) => onThemeChange(data.value as ThemeMode)}
            aria-label="Choose color theme"
          >
            {THEME_OPTIONS.map(({ value, label }) => (
              <Radio key={value} value={value} label={label} />
            ))}
          </RadioGroup>
        </div>

        <Divider />

        {/* Brand palette swatch */}
        <div className={styles.section} style={{ marginTop: tokens.spacingVerticalL }}>
          <Text as="span" className={styles.sectionLabel}>Brand palette</Text>
          <div className={styles.swatchRow} aria-label="Brand colors">
            <div
              className={styles.swatch}
              style={{ backgroundColor: tmhlTokens.colorMidnightNavy }}
              title="Midnight Navy #0B1A2C"
              role="img"
              aria-label="Midnight Navy"
            />
            <div
              className={styles.swatch}
              style={{ backgroundColor: tmhlTokens.colorLegalGold }}
              title="Legal Gold #D4AF6A"
              role="img"
              aria-label="Legal Gold"
            />
            <div
              className={styles.swatch}
              style={{ backgroundColor: tmhlTokens.colorSlatesilver }}
              title="Slate Silver #B9C5D3"
              role="img"
              aria-label="Slate Silver"
            />
          </div>
        </div>

        <Divider />

        <div className={styles.disclaimer} style={{ marginTop: tokens.spacingVerticalL }}>
          <Text as="p" className={styles.disclaimerText}>
            <strong>Legal reference only — not legal advice.</strong> Always verify content
            against current official sources. Content marked <em>draft</em> or{" "}
            <em>pending review</em> requires attorney verification before reliance.
          </Text>
        </div>

        <Text as="p" className={styles.version}>
          TMHL Navigator v0.2.0 · Phase 2 — Fluent shell
        </Text>
      </DrawerBody>
    </OverlayDrawer>
  )
}
