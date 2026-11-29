import { useEffect, useState, type RefObject } from "react"
import { useLocation } from "react-router-dom"

/**
 * Frozen navy header shown at the top of every in-app page.
 * It takes the page's own main heading, so all pages get it without per-page edits.
 * The dashboard keeps its own hero, which is frozen instead (see .tmhl-sticky-hero).
 */
export function PageBanner({ contentRef }: { contentRef: RefObject<HTMLDivElement | null> }) {
  const location = useLocation()
  const [title, setTitle] = useState("")
  const isDashboard = location.pathname === "/"

  useEffect(() => {
    const root = contentRef.current
    if (!root || isDashboard) return
    const pick = () => {
      const h = root.querySelector<HTMLElement>("h1, .fui-LargeTitle, .fui-Title1")
      if (h) {
        h.classList.add("tmhl-banner-source")
        setTitle(h.textContent?.trim() ?? "")
      } else {
        setTitle("")
      }
    }
    pick()
    const obs = new MutationObserver(pick)
    obs.observe(root, { childList: true, subtree: true })
    return () => obs.disconnect()
  }, [contentRef, location.pathname, isDashboard])

  if (isDashboard || !title) return null
  return (
    <div className="tmhl-page-banner" role="region" aria-label="Page title">
      <h1 className="tmhl-page-banner-title">{title}</h1>
    </div>
  )
}
