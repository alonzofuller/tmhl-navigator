import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components"
import type { HTMLAttributes, ReactNode } from "react"

// Borderless text label used in place of Fluent's pill Badge
export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color"> {
  appearance?: "filled" | "ghost" | "outline" | "tint"
  color?: "brand" | "danger" | "important" | "informative" | "severe" | "subtle" | "success" | "warning"
  size?: "tiny" | "extra-small" | "small" | "medium" | "large" | "extra-large"
  shape?: "circular" | "rounded" | "square"
  icon?: ReactNode
  iconPosition?: "before" | "after"
}

const useStyles = makeStyles({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "11px",
    lineHeight: "16px",
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    verticalAlign: "middle",
    "& svg": { width: "12px", height: "12px" },
  },
  large: { fontSize: "12px" },
  brand: { color: "var(--tmhl-gold)" },
  danger: { color: tokens.colorPaletteRedForeground1 },
  warning: { color: tokens.colorPaletteDarkOrangeForeground1 },
  success: { color: tokens.colorPaletteGreenForeground1 },
  informative: { color: "var(--tmhl-accent)" },
  subtle: { color: tokens.colorNeutralForeground3 },
})

export function Badge({
  appearance: _appearance,
  color = "brand",
  size,
  shape: _shape,
  icon,
  iconPosition = "before",
  className,
  children,
  ...rest
}: BadgeProps) {
  const styles = useStyles()
  const tone =
    color === "danger" || color === "severe" || color === "important"
      ? styles.danger
      : color === "warning"
        ? styles.warning
        : color === "success"
          ? styles.success
          : color === "informative"
            ? styles.informative
            : color === "subtle"
              ? styles.subtle
              : styles.brand
  const large = size === "large" || size === "extra-large" || size === "medium"
  return (
    <span className={mergeClasses("tmhl-label", styles.base, tone, large && styles.large, className)} {...rest}>
      {iconPosition === "before" && icon}
      {children}
      {iconPosition === "after" && icon}
    </span>
  )
}
