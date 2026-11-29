import { Badge, type BadgeProps } from "@fluentui/react-components"
import type { ReviewStatus } from "../../types"

interface ReviewStatusBadgeProps {
  status: ReviewStatus
  size?: BadgeProps["size"]
}

const STATUS_CONFIG: Record<ReviewStatus, { label: string; color: BadgeProps["color"]; appearance: BadgeProps["appearance"] }> = {
  reviewed: { label: "Verified", color: "success", appearance: "tint" },
  draft: { label: "Draft — attorney review required", color: "warning", appearance: "tint" },
  "pending-review": { label: "Pending review", color: "informative", appearance: "tint" },
  stub: { label: "Coming soon", color: "subtle", appearance: "outline" },
}

export function ReviewStatusBadge({ status, size = "small" }: ReviewStatusBadgeProps) {
  const config = STATUS_CONFIG[status]
  return (
    <Badge
      color={config.color}
      appearance={config.appearance}
      size={size}
      aria-label={`Content status: ${config.label}`}
    >
      {config.label}
    </Badge>
  )
}
