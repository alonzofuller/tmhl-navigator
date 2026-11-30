import { Button } from "@fluentui/react-components"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import CompassStar from "../../assets/compass-star.svg?react"

const KEY = "tmhl-intro-seen"

export function isDesktopApp() {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window
}

export function shouldShowIntro() {
  if (!isDesktopApp()) return false
  try {
    return localStorage.getItem(KEY) !== "1"
  } catch {
    return false
  }
}

const SLIDES = [
  {
    eyebrow: "Welcome",
    title: "Texas Mental Health Law Navigator",
    body: "A professional reference built for the attorneys, prosecutors, courts and clinicians who work inside the Texas mental health system.",
  },
  {
    eyebrow: "Every pathway",
    title: "From emergency detention to discharge",
    body: "Civil commitment under the Health and Safety Code and criminal mental health under the Code of Criminal Procedure, broken into clear steps with the responsible party, deadlines and statutory authority at each stage.",
  },
  {
    eyebrow: "Built for practice",
    title: "Reach your client. Find the court. File the right form.",
    body: "Attorney access playbooks, Dallas and Harris County court and crisis contacts, a directory of all 254 counties, and fillable motions and checklists.",
  },
  {
    eyebrow: "Your 72-hour access",
    title: "Set up in about a minute",
    body: "Create your account, tell us your role and county, and the navigator arranges itself around your practice. Your full-access trial begins when your account is created.",
  },
]

export function IntroTour({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0)
  const navigate = useNavigate()
  const last = i === SLIDES.length - 1
  const s = SLIDES[i]

  function finish(path: string) {
    try {
      localStorage.setItem(KEY, "1")
    } catch {
      // ignore
    }
    onDone()
    navigate(path)
  }

  return (
    <div className="tmhl-intro">
      <div className="tmhl-intro-glow" aria-hidden="true" />
      <div className="tmhl-intro-inner" key={i}>
        <CompassStar className="tmhl-intro-logo" aria-hidden="true" focusable="false" />
        <div className="tmhl-intro-eyebrow">{s.eyebrow}</div>
        <h1 className="tmhl-intro-title">{s.title}</h1>
        <p className="tmhl-intro-body">{s.body}</p>
      </div>
      <div className="tmhl-intro-footer">
        <div className="tmhl-intro-dots" aria-label={`Step ${i + 1} of ${SLIDES.length}`}>
          {SLIDES.map((_, n) => (
            <span key={n} className={n === i ? "on" : ""} />
          ))}
        </div>
        <div className="tmhl-intro-actions">
          {!last && (
            <Button appearance="transparent" className="tmhl-intro-skip" onClick={() => finish("/")}>
              Skip
            </Button>
          )}
          {i > 0 && (
            <Button className="tmhl-intro-secondary" onClick={() => setI(i - 1)}>
              Back
            </Button>
          )}
          {last ? (
            <>
              <Button className="tmhl-intro-secondary" onClick={() => finish("/signin")}>
                I have an account
              </Button>
              <Button className="tmhl-intro-primary" onClick={() => finish("/signup")}>
                Create my account
              </Button>
            </>
          ) : (
            <Button className="tmhl-intro-primary" onClick={() => setI(i + 1)}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
