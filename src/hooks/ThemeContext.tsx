import { createContext, useContext, type ReactNode } from "react"
import type { ThemeMode } from "../types"
import { useThemeMode } from "./useThemeMode"

interface ThemeContextValue {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { themeMode, setThemeMode } = useThemeMode()
  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useThemeContext must be used inside ThemeProvider")
  return ctx
}
