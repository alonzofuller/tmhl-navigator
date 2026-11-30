import { useState, useMemo } from "react"
import {
  Text,
  Button,
  Card,
  Select,
  Label,
  makeStyles,
  tokens,
  Divider,
  MessageBar,
  MessageBarBody,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import {
  ArrowRightRegular,
  MapRegular,
  CheckmarkCircleRegular,
  InfoRegular,
  BookmarkRegular,
  BookmarkFilled,
} from "@fluentui/react-icons"
import {
  PROCEDURES,
} from "../data"
import type { Procedure, ProcedureRole, ProcedureDomain } from "../types"
import { useBookmarks } from "../hooks/useBookmarks"
import { ReviewStatusBadge } from "../components/shared/ReviewStatusBadge"

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
    maxWidth: "100%",
  },
  selectorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: tokens.spacingHorizontalM,
    padding: tokens.spacingHorizontalL,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
  },
  filterGroup: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  resultCard: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
  },
  resultHeader: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
  resultTitle: {
    flexGrow: 1,
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase400,
  },
  stepRow: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "flex-start",
  },
  stepNumber: {
    flexShrink: 0,
    width: "28px",
    height: "28px",
    borderRadius: 0,
    background: "transparent",
    color: "var(--tmhl-gold)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase200,
  },
  stepContent: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  pill: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    flexWrap: "wrap",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalXXL,
    color: tokens.colorNeutralForeground3,
  },
  resultList: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  draftBar: {
    marginBottom: tokens.spacingVerticalXS,
  },
})

const JURISDICTIONS = [
  { label: "Any / Statewide", value: "" },
  { label: "Statewide Texas", value: "statewide" },
  { label: "Dallas County", value: "dallas" },
  { label: "Harris County", value: "harris" },
]

const ROLES: { label: string; value: ProcedureRole | "" }[] = [
  { label: "Any role", value: "" },
  { label: "Defense Attorney", value: "defense-attorney" },
  { label: "Civil Commitment Attorney", value: "civil-commitment-attorney" },
  { label: "Prosecutor", value: "prosecutor" },
  { label: "Public Defender", value: "public-defender" },
  { label: "Healthcare Professional", value: "healthcare-professional" },
  { label: "Court Personnel", value: "court-personnel" },
  { label: "Paralegal", value: "paralegal" },
  { label: "Agency", value: "agency" },
  { label: "General Public", value: "general-public" },
]

const DOMAINS: { label: string; value: ProcedureDomain | "" }[] = [
  { label: "All matter types", value: "" },
  { label: "Civil Mental Health", value: "civil-mh" },
  { label: "Attorney Representation", value: "attorney-representation" },
  { label: "HIPAA / Records", value: "hipaa-records" },
  { label: "Patient Rights", value: "patient-rights" },
  { label: "Criminal Mental Health", value: "criminal-mh" },
  { label: "Diversion / Jail Release", value: "diversion-jail" },
  { label: "Referral Coordination", value: "referral-coordination" },
]

// Some procedure sets (attorney access) use `steps` and omit optional lists; fill safe defaults.
function normalizeProcedure(p: Procedure): Procedure {
  const raw = p as unknown as Record<string, unknown>
  const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])
  const steps = arr<Procedure["workflowSteps"][number]>(raw.workflowSteps ?? raw.steps).map((s, i) => {
    const st = s as unknown as Record<string, unknown>
    return {
      ...s,
      id: (st.id as string) ?? `${p.id}-step-${i + 1}`,
      stepNumber: (st.stepNumber as number) ?? i + 1,
      deadlines: arr<Procedure["workflowSteps"][number]["deadlines"][number]>(st.deadlines),
      legalAuthority: arr<string>(st.legalAuthority),
    }
  })
  return {
    ...p,
    jurisdiction: p.jurisdiction ?? "statewide",
    applicableRoles: arr(raw.applicableRoles),
    legalAuthority: arr(raw.legalAuthority),
    prerequisites: arr(raw.prerequisites),
    outcomes: arr(raw.outcomes),
    exceptions: arr(raw.exceptions),
    workflowSteps: steps,
  }
}

const ALL_PROCEDURES: Procedure[] = PROCEDURES.map(normalizeProcedure)

function ProcedureResultCard({ procedure }: { procedure: Procedure }) {
  const styles = useStyles()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(procedure.id)
  return (
    <Card className={styles.resultCard} role="article" aria-label={procedure.title}>
      {procedure.reviewStatus === "draft" && (
        <MessageBar className={styles.draftBar} intent="warning" layout="auto">
          <MessageBarBody>
            <strong>Draft content</strong> — not attorney-reviewed. Verify citations before reliance.
          </MessageBarBody>
        </MessageBar>
      )}
      <div className={styles.resultHeader}>
        <MapRegular style={{ color: "var(--tmhl-gold)", flexShrink: 0, marginTop: "2px" }} />
        <Text className={styles.resultTitle}>{procedure.title}</Text>
        <ReviewStatusBadge status={procedure.reviewStatus} />
        <Button
          appearance="subtle"
          size="small"
          icon={bookmarked ? <BookmarkFilled style={{ color: "var(--tmhl-gold)" }} /> : <BookmarkRegular />}
          onClick={() => toggleBookmark({ id: procedure.id, kind: "procedure", title: procedure.title, subtitle: `Procedure ${procedure.catalogNumber} · ${procedure.domain}` })}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark this procedure"}
        />
      </div>

      <div className={styles.pill}>
        {procedure.catalogNumber && <Badge appearance="tint" color="brand">#{procedure.catalogNumber}</Badge>}
        <Badge appearance="tint">{procedure.domain}</Badge>
        {procedure.stage && <Badge appearance="outline">{procedure.stage}</Badge>}
      </div>

      <div>
        <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
          Legal authority: {procedure.legalAuthority.join(" · ")}
        </Text>
      </div>

      {procedure.prerequisites.length > 0 && (
        <div>
          <Text size={200} weight="semibold">Prerequisites</Text>
          <ul style={{ margin: "4px 0 0 20px", padding: 0 }}>
            {procedure.prerequisites.map((p, i) => (
              <li key={i}><Text size={200}>{p}</Text></li>
            ))}
          </ul>
        </div>
      )}

      <Accordion collapsible>
        <AccordionItem value="steps">
          <AccordionHeader>
            <Text size={300} weight="semibold">
              {procedure.workflowSteps.length} workflow step{procedure.workflowSteps.length !== 1 ? "s" : ""}
            </Text>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM, paddingTop: tokens.spacingVerticalS }}>
              {procedure.workflowSteps.map((step) => (
                <div key={step.id} className={styles.stepRow}>
                  <div className={styles.stepNumber} aria-label={`Step ${step.stepNumber}`}>
                    {step.stepNumber}
                  </div>
                  <div className={styles.stepContent}>
                    <Text weight="semibold" size={300}>{step.title}</Text>
                    <Text size={200} style={{ color: tokens.colorNeutralForeground2 }}>{step.description}</Text>
                    {step.responsibleParty && (
                      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                        Responsible: {step.responsibleParty}
                      </Text>
                    )}
                    {step.deadlines.length > 0 && (
                      <div className={styles.pill}>
                        {step.deadlines.map((d, i) => (
                          <Badge key={i} appearance="tint" color="warning" size="small">
                            ⏱ {d.label}{d.notes ? ` (${d.notes})` : ""}
                            {!d.verified && " — verify"}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {step.legalAuthority.length > 0 && (
                      <Text size={100} style={{ color: tokens.colorNeutralForeground4 }}>
                        Authority: {step.legalAuthority.join(", ")}
                      </Text>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>

      {procedure.outcomes.length > 0 && (
        <div>
          <Text size={200} weight="semibold">Possible outcomes</Text>
          <div className={styles.pill} style={{ marginTop: "4px" }}>
            {procedure.outcomes.map((o, i) => (
              <Badge key={i} appearance="outline" size="small"><CheckmarkCircleRegular style={{ marginRight: "2px" }} />{o}</Badge>
            ))}
          </div>
        </div>
      )}

      {procedure.exceptions.length > 0 && (
        <div>
          <Text size={200} weight="semibold" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <InfoRegular /> Exceptions
          </Text>
          <ul style={{ margin: "4px 0 0 20px", padding: 0 }}>
            {procedure.exceptions.map((e, i) => (
              <li key={i}><Text size={200}>{e}</Text></li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  )
}

export function NavigatorPage() {
  const styles = useStyles()
  const [jurisdiction, setJurisdiction] = useState("")
  const [role, setRole] = useState<ProcedureRole | "">("")
  const [domain, setDomain] = useState<ProcedureDomain | "">("")

  const hasSelection = !!jurisdiction || !!role || !!domain

  const matches = useMemo<Procedure[]>(() => {
    let results = [...ALL_PROCEDURES]

    if (jurisdiction) {
      results = results.filter((p) => {
        const j = Array.isArray(p.jurisdiction) ? p.jurisdiction : [p.jurisdiction]
        return j.includes(jurisdiction) || j.includes("statewide")
      })
    }
    if (role) {
      results = results.filter((p) => p.applicableRoles.includes(role))
    }
    if (domain) {
      results = results.filter((p) => p.domain === domain)
    }

    return results
  }, [jurisdiction, role, domain])

  return (
    <div className={styles.root}>
      <div>
        <Text as="h1" size={700} weight="semibold">Procedure Navigator</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Select your jurisdiction, professional role, and matter type to find relevant procedures.
        </Text>
      </div>

      <div className={styles.selectorGrid}>
        <div className={styles.filterGroup}>
          <Label htmlFor="nav-jurisdiction" weight="semibold">Jurisdiction / County</Label>
          <Select id="nav-jurisdiction" value={jurisdiction} onChange={(_, d) => setJurisdiction(d.value)}>
            {JURISDICTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div className={styles.filterGroup}>
          <Label htmlFor="nav-role" weight="semibold">Your Role</Label>
          <Select id="nav-role" value={role} onChange={(_, d) => setRole(d.value as ProcedureRole | "")}>
            {ROLES.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div className={styles.filterGroup}>
          <Label htmlFor="nav-domain" weight="semibold">Matter Type</Label>
          <Select id="nav-domain" value={domain} onChange={(_, d) => setDomain(d.value as ProcedureDomain | "")}>
            {DOMAINS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
      </div>

      <Divider />

      {!hasSelection ? (
        <div className={styles.emptyState}>
          <MapRegular style={{ fontSize: "48px", opacity: 0.3 }} />
          <Text size={500} weight="semibold">Select options above to begin</Text>
          <Text size={300}>Choose a jurisdiction, role, and matter type to route to relevant procedures.</Text>
        </div>
      ) : matches.length === 0 ? (
        <div className={styles.emptyState}>
          <ArrowRightRegular style={{ fontSize: "48px", opacity: 0.3 }} />
          <Text size={500} weight="semibold">No procedures match this combination</Text>
          <Text size={300}>
            Try broadening your selection — not all role + jurisdiction + matter combinations are catalogued yet.
          </Text>
          <Button onClick={() => { setJurisdiction(""); setRole(""); setDomain("") }}>
            Reset selection
          </Button>
        </div>
      ) : (
        <div className={styles.resultList} role="list" aria-label="Matching procedures">
          <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
            {matches.length} procedure{matches.length !== 1 ? "s" : ""} match your selection
          </Text>
          {matches.map((p) => (
            <div key={p.id} role="listitem">
              <ProcedureResultCard procedure={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

