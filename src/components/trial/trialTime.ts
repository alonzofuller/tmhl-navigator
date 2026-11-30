import { useEffect, useState } from "react"

export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

// "3 days", "2 days", "1 day", then "23 hours" ... "1 hour", then minutes
export function timeLeftLabel(msLeft: number) {
  if (msLeft <= 0) return "0 hours"
  if (msLeft > DAY) {
    const d = Math.ceil(msLeft / DAY)
    return `${d} days`
  }
  if (msLeft > HOUR) {
    const h = Math.ceil(msLeft / HOUR)
    return h >= 24 ? "1 day" : `${h} hour${h === 1 ? "" : "s"}`
  }
  const m = Math.max(1, Math.ceil(msLeft / 60_000))
  return `${m} minute${m === 1 ? "" : "s"}`
}

export function clockLabel(msLeft: number) {
  const s = Math.max(0, Math.floor(msLeft / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`
}
