import { Button } from "@fluentui/react-components"
import { Clock20Regular } from "@fluentui/react-icons"
import { useQuery } from "convex/react"
import { useNavigate } from "react-router-dom"
import { api } from "../../../convex/_generated/api"
import { clockLabel, timeLeftLabel, useNow } from "./trialTime"

// Slim countdown bar shown at the top of the app during the 72-hour trial
export function TrialBanner() {
  const access = useQuery(api.access.status)
  const now = useNow(access?.plan === "trial" && access.trialEndsAt - Date.now() < 3_600_000 ? 15_000 : 60_000)
  const navigate = useNavigate()
  if (!access || access.plan !== "trial") return null
  const left = access.trialEndsAt - now
  if (left <= 0) return null
  const urgent = left <= 24 * 60 * 60 * 1000
  return (
    <div className={`tmhl-trial-bar${urgent ? " tmhl-trial-bar-urgent" : ""}`} role="status">
      <Clock20Regular aria-hidden="true" />
      <span>
        <strong>Free trial: {timeLeftLabel(left)} left</strong>
        <span className="tmhl-trial-clock"> ({clockLabel(left)})</span>
      </span>
      <span className="tmhl-trial-spacer" />
      <Button size="small" className="tmhl-trial-btn" onClick={() => navigate("/subscribe")}>
        {access.requestedSubscription ? "Subscription requested" : "Request to subscribe"}
      </Button>
    </div>
  )
}
