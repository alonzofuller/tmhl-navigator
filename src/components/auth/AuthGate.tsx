import { Spinner } from "@fluentui/react-components"
import { useConvexAuth, useQuery } from "convex/react"
import { useEffect, useRef, type ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import { useThemeContext } from "../../hooks/ThemeContext"
import type { ThemeMode } from "../../types"
import SubscribePage from "../../pages/account/SubscribePage"
import { useNow } from "../trial/trialTime"

function FullPageSpinner() {
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Spinner label="Loading TMHL Navigator" />
    </div>
  )
}

/**
 * Signed out: "/" shows the public landing page; any other app path goes to sign in.
 * Signed in without finished setup: goes to the setup wizard.
 */
export function AuthGate({ landing, children }: { landing: ReactNode; children: ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth()
  const location = useLocation()
  const me = useQuery(api.profiles.me, isAuthenticated ? {} : "skip")
  const access = useQuery(api.access.status, isAuthenticated ? {} : "skip")
  const now = useNow(15_000)
  const { themeMode, setThemeMode } = useThemeContext()
  const themeSynced = useRef(false)

  useEffect(() => {
    const saved = me?.profile?.themeMode as ThemeMode | undefined
    if (!themeSynced.current && saved) {
      themeSynced.current = true
      if (saved !== themeMode) setThemeMode(saved)
    }
  }, [me, themeMode, setThemeMode])

  if (isLoading) return <FullPageSpinner />
  if (!isAuthenticated) {
    if (location.pathname === "/") return <>{landing}</>
    const next = location.pathname + location.search
    return <Navigate to={`/signin?next=${encodeURIComponent(next)}`} replace />
  }
  if (me === undefined) return <FullPageSpinner />
  if (!me?.profile?.onboardingComplete) return <Navigate to="/welcome" replace />
  if (access === undefined) return <FullPageSpinner />
  if (access?.plan === "trial" && access.trialEndsAt <= now) return <SubscribePage locked />
  return <>{children}</>
}

export function RequireSignedIn({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useConvexAuth()
  if (isLoading) return <FullPageSpinner />
  if (!isAuthenticated) return <Navigate to="/signin" replace />
  return <>{children}</>
}
