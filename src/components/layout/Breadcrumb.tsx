import {
  Breadcrumb as FluentBreadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  makeStyles,
  tokens,
} from "@fluentui/react-components"
import { Link, useLocation } from "react-router-dom"

const useStyles = makeStyles({
  wrap: {
    paddingLeft: tokens.spacingHorizontalXXS,
    paddingBottom: tokens.spacingVerticalS,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    marginBottom: tokens.spacingVerticalL,
  },
})

// Map path segments to readable labels
const SEGMENT_LABELS: Record<string, string> = {
  dallas: "Dallas County",
  harris: "Harris County",
  statewide: "Statewide Texas",
  attorney: "Attorney Access Center",
  representation: "Representation",
  civil: "Civil Commitment",
  criminal: "Criminal Mental Health",
  diversion: "Diversion & Bonds",
  rights: "Patient Rights",
  statutes: "Statutes",
  records: "Records & HIPAA",
  documents: "Forms & Documents",
  directory: "Professional Directory",
  programs: "Programs",
  navigator: "Procedure Navigator",
  search: "Search",
}

export function Breadcrumb() {
  const { pathname } = useLocation()
  const styles = useStyles()

  const segments = pathname.split("/").filter(Boolean)

  // Don't show on dashboard
  if (segments.length === 0) return null

  const crumbs = [
    { label: "Dashboard", path: "/" },
    ...segments.map((seg, i) => ({
      label: SEGMENT_LABELS[seg] ?? seg.replace(/-/g, " "),
      path: "/" + segments.slice(0, i + 1).join("/"),
    })),
  ]

  return (
    <nav aria-label="Breadcrumb" className={styles.wrap}>
      <FluentBreadcrumb>
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <span key={crumb.path} style={{ display: "contents" }}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbButton current aria-current="page">
                    {crumb.label}
                  </BreadcrumbButton>
                ) : (
                  <BreadcrumbButton as={Link as unknown as "button"}
                    // @ts-expect-error react-router Link
                    to={crumb.path}
                  >
                    {crumb.label}
                  </BreadcrumbButton>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbDivider />}
            </span>
          )
        })}
      </FluentBreadcrumb>
    </nav>
  )
}
