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

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`

// One readable value: "2 days 23 hours", then "5 hours 12 minutes", then "9 minutes"
export function timeLeftLabel(msLeft: number) {
  if (msLeft <= 0) return "0 minutes"
  const d = Math.floor(msLeft / DAY)
  const h = Math.floor((msLeft % DAY) / HOUR)
  const m = Math.max(1, Math.floor((msLeft % HOUR) / 60_000))
  if (d > 0) return h > 0 ? `${plural(d, "day")} ${plural(h, "hour")}` : plural(d, "day")
  if (h > 0) return `${plural(h, "hour")} ${plural(m, "minute")}`
  return plural(m, "minute")
}

export function clockLabel(msLeft: number) {
  const s = Math.max(0, Math.floor(msLeft / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`
}
