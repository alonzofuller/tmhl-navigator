import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import { useRef, useState } from "react"
import { PageBanner } from "./PageBanner"
import { TrialBanner } from "../trial/TrialBanner"
import { Outlet } from "react-router-dom"
import { useThemeContext } from "../../hooks/ThemeContext"
import { AppHeader } from "./AppHeader"
import { Breadcrumb } from "./Breadcrumb"
import { SettingsDrawer } from "./SettingsDrawer"
import { Sidebar } from "./Sidebar"

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    overflow: "hidden",
  },
  body: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
  },
  main: {
    flex: 1,
    overflowY: "auto",
    backgroundColor: tokens.colorNeutralBackground2,
    padding: 0,
  },
  mainContent: {
    width: "100%",
    padding: `${tokens.spacingVerticalXL} 32px`,
    "@media (max-width: 768px)": {
      padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
    },
    "@media (max-width: 480px)": {
      padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM}`,
    },
  },
})

export function AppShell() {
  const styles = useStyles()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const { themeMode, setThemeMode } = useThemeContext()

  return (
    <div className={mergeClasses(styles.root)}>
      <AppHeader
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed((v) => !v)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <TrialBanner />
      <div className={styles.body}>
        <Sidebar collapsed={sidebarCollapsed} />

        <main
          className={styles.main}
          role="main"
          id="main-content"
          tabIndex={-1}
        >
          <PageBanner contentRef={contentRef} />
          <div className={styles.mainContent} ref={contentRef}>
            <Breadcrumb />
            <Outlet />
          </div>
        </main>
      </div>

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
      />
    </div>
  )
}
