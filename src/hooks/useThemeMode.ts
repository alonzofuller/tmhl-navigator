import { useEffect, useState } from "react"
import type { ThemeMode } from "../types"

const STORAGE_KEY = "tmhl-theme-mode"

export function useThemeMode() {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    try {
      return (localStorage.getItem(STORAGE_KEY) as ThemeMode) ?? "system"
    } catch {
      return "system"
    }
  })

  const resolvedMode: Exclude<ThemeMode, "system"> = (() => {
    if (themeMode !== "system") return themeMode
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  })()

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = () => setThemeModeState((prev) => prev) // re-render when system changes
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  function setThemeMode(mode: ThemeMode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // ignore storage errors
    }
    setThemeModeState(mode)
  }

  return { themeMode, resolvedMode, setThemeMode }
}
