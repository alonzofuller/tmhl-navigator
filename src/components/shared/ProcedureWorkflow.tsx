import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  MessageBar,
  MessageBarBody,
  Text,
  makeStyles,
  tokens,
  Tooltip,
  Button,
} from "@fluentui/react-components"
import { Badge } from "./Badge"
import {
  CheckmarkCircleRegular,
  InfoRegular,
  WarningRegular,
  ArrowSplitRegular,
  BookmarkRegular,
  BookmarkFilled,
  LinkRegular,
} from "@fluentui/react-icons"
import type { Procedure, WorkflowStep } from "../../types"
import { useBookmarks } from "../../hooks/useBookmarks"
import { ReviewStatusBadge } from "./ReviewStatusBadge"
import { Link } from "react-router-dom"
import { TEMPLATES } from "../../data/templates"

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
  },
  headerRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
  },
  headerMain: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  metaRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    alignItems: "center",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
  },
  sectionTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    marginBottom: tokens.spacingVerticalXS,
  },
  stepContainer: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    padding: `${tokens.spacingVerticalM} 0`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  stepNumber: {
    flexShrink: 0,
    width: "32px",
    height: "32px",
    borderRadius: 0,
    background: "transparent",
    color: "var(--tmhl-gold)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase200,
    marginTop: "2px",
  },
  stepBody: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  stepMeta: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    alignItems: "center",
  },
  pill: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    flexWrap: "wrap",
  },
  actionList: {
    margin: "4px 0 0 20px",
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  branchBox: {
    padding: tokens.spacingHorizontalM,
    background: tokens.colorNeutralBackground3,
    borderLeft: `3px solid var(--tmhl-gold)`,
    borderRadius: `0 ${tokens.borderRadiusMedium} ${tokens.borderRadiusMedium} 0`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  outcomeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
})

function StepCard({ step }: { step: WorkflowStep }) {
  const styles = useStyles()
  return (
    <div className={styles.stepContainer}>
      <div className={styles.stepNumber} aria-label={`Step ${step.stepNumber}`}>
        {step.stepNumber}
      </div>
      <div className={styles.stepBody}>
        <div className={styles.stepMeta}>
          <Text weight="semibold" size={400}>{step.title}</Text>
          {step.isDecisionPoint && (
            <Badge appearance="tint" color="warning" icon={<ArrowSplitRegular />}>Decision point</Badge>
          )}
        </div>

        <Text size={300} style={{ color: tokens.colorNeutralForeground2 }}>{step.description}</Text>

        {step.responsibleParty && (
          <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
            <strong>Responsible party:</strong> {step.responsibleParty}
          </Text>
        )}

        {step.triggeringEvents.length > 0 && (
          <div>
            <Text size={200} weight="semibold">Triggered by</Text>
            <div className={styles.pill} style={{ marginTop: "2px" }}>
              {step.triggeringEvents.map((e, i) => (
                <Badge key={i} appearance="outline" size="small">{e}</Badge>
              ))}
            </div>
          </div>
        )}

        {step.prerequisites.length > 0 && (
          <div>
            <Text size={200} weight="semibold">Prerequisites</Text>
            <ul className={styles.actionList}>
              {step.prerequisites.map((p, i) => (
                <li key={i}><Text size={200}>{p}</Text></li>
              ))}
            </ul>
          </div>
        )}

        {step.exactActions.length > 0 && (
          <div>
            <Text size={200} weight="semibold">Required actions</Text>
            <ol className={styles.actionList}>
              {step.exactActions.map((a, i) => (
                <li key={i}><Text size={200}>{a}</Text></li>
              ))}
            </ol>
          </div>
        )}

        {step.deadlines.length > 0 && (
          <div className={styles.pill}>
            {step.deadlines.map((d, i) => (
              <Badge key={i} appearance="tint" color={d.verified ? "warning" : "important"} size="small">
                ⏱ {d.label}{(d as { value?: string }).value ? ` — ${(d as { value?: string }).value}` : d.notes ? ` — ${d.notes}` : d.daysFromTrigger !== undefined ? ` — ${d.daysFromTrigger} day(s)` : ""}
                {!d.verified && " (unverified — confirm)"}
              </Badge>
            ))}
          </div>
        )}

        {step.documents.length > 0 && (
          <div>
            <Text size={200} weight="semibold">Related forms</Text>
            <div className={styles.pill} style={{ marginTop: "2px" }}>
              {step.documents.map((d, i) => (
                <Badge key={i} appearance="tint" color="informative" size="small" icon={<LinkRegular />}>{d}</Badge>
              ))}
            </div>
          </div>
        )}

        {step.legalAuthority.length > 0 && (
          <Text size={100} style={{ color: tokens.colorNeutralForeground4 }}>
            Authority: {step.legalAuthority.join(" · ")}
          </Text>
        )}

        {step.outcomes.length > 0 && (
          <div className={styles.outcomeRow}>
            {step.outcomes.map((o, i) => (
              <Badge key={i} appearance="outline" size="small">
                <CheckmarkCircleRegular style={{ marginRight: "2px" }} />{o}
              </Badge>
            ))}
          </div>
        )}

        {step.isDecisionPoint && step.branchOptions && step.branchOptions.length > 0 && (
          <div className={styles.branchBox}>
            <Text size={200} weight="semibold">
              <ArrowSplitRegular /> Branches
            </Text>
            {step.branchOptions.map((b, i) => (
              <Text key={i} size={200}>→ {b}</Text>
            ))}
          </div>
        )}

        {step.notes && (
          <Text size={200} style={{ color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
            Note: {step.notes}
          </Text>
        )}
      </div>
    </div>
  )
}

interface Props {
  procedure: Procedure
  showBookmark?: boolean
}

export function ProcedureWorkflow({ procedure, showBookmark = true }: Props) {
  const styles = useStyles()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(procedure.id)
  const steps: WorkflowStep[] =
    procedure.workflowSteps ?? (procedure as unknown as { steps?: WorkflowStep[] }).steps ?? []
  const formIds: string[] =
    procedure.formIds ?? (procedure as unknown as { relatedForms?: string[] }).relatedForms ?? []

  return (
    <div className={styles.root}>
      {/* Header */}
      <div className={styles.headerRow}>
        <div className={styles.headerMain}>
          <Text as="h2" size={600} weight="semibold">{procedure.title}</Text>
          <div className={styles.metaRow}>
            {procedure.catalogNumber !== undefined && (
              <Badge appearance="tint" color="brand">#{procedure.catalogNumber}</Badge>
            )}
            <Badge appearance="tint">{procedure.domain}</Badge>
            {procedure.stage && <Badge appearance="outline">{procedure.stage}</Badge>}
            <ReviewStatusBadge status={procedure.reviewStatus} />
          </div>
        </div>
        {showBookmark && (
          <Tooltip content={bookmarked ? "Remove bookmark" : "Bookmark"} relationship="label">
            <Button
              appearance="subtle"
              icon={bookmarked ? <BookmarkFilled style={{ color: "var(--tmhl-gold)" }} /> : <BookmarkRegular />}
              onClick={() => toggleBookmark({
                id: procedure.id,
                kind: "procedure",
                title: procedure.title,
                subtitle: `Procedure ${procedure.catalogNumber} · ${procedure.domain}`,
              })}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark this procedure"}
            />
          </Tooltip>
        )}
      </div>

      {/* Draft warning */}
      {(procedure.reviewStatus === "draft" || procedure.reviewStatus === "stub") && (
        <MessageBar intent="warning">
          <MessageBarBody>
            <strong>Draft content</strong> — not yet attorney-reviewed. Treat citations as reference only and verify before reliance.
            {procedure.draftNote && ` ${procedure.draftNote}`}
          </MessageBarBody>
        </MessageBar>
      )}

      {/* Legal authority */}
      <div className={styles.section}>
        <Text className={styles.sectionTitle}>Legal authority</Text>
        <div className={styles.pill}>
          {procedure.legalAuthority.map((a, i) => (
            <Badge key={i} appearance="tint" color="success">{a}</Badge>
          ))}
        </div>
      </div>

      {/* Prerequisites */}
      {procedure.prerequisites.length > 0 && (
        <div className={styles.section}>
          <Text className={styles.sectionTitle}>Prerequisites</Text>
          <ul style={{ margin: 0, paddingLeft: "20px" }}>
            {procedure.prerequisites.map((p, i) => (
              <li key={i}><Text size={300}>{p}</Text></li>
            ))}
          </ul>
        </div>
      )}

      {/* Workflow steps */}
      <div>
        <Text as="h3" size={400} weight="semibold" style={{ marginBottom: tokens.spacingVerticalM }}>
          Workflow — {steps.length} step{steps.length !== 1 ? "s" : ""}
        </Text>
        <div>
          {steps.map((step) => (
            <StepCard key={step.id ?? step.stepNumber} step={step} />
          ))}
        </div>
      </div>

      {/* Outcomes */}
      {procedure.outcomes.length > 0 && (
        <div className={styles.section}>
          <Text className={styles.sectionTitle}>
            <CheckmarkCircleRegular style={{ marginRight: "4px" }} />Possible outcomes
          </Text>
          <div className={styles.pill}>
            {procedure.outcomes.map((o, i) => (
              <Badge key={i} appearance="tint" color="success" size="medium">{o}</Badge>
            ))}
          </div>
        </div>
      )}

      {/* Exceptions & alternatives */}
      {(procedure.exceptions.length > 0 || procedure.alternativeRoutes.length > 0) && (
        <Accordion collapsible>
          {procedure.exceptions.length > 0 && (
            <AccordionItem value="exceptions">
              <AccordionHeader icon={<InfoRegular />}>
                Exceptions ({procedure.exceptions.length})
              </AccordionHeader>
              <AccordionPanel>
                <ul style={{ margin: 0, paddingLeft: "20px" }}>
                  {procedure.exceptions.map((e, i) => (
                    <li key={i}><Text size={300}>{e}</Text></li>
                  ))}
                </ul>
              </AccordionPanel>
            </AccordionItem>
          )}
          {procedure.alternativeRoutes.length > 0 && (
            <AccordionItem value="alternatives">
              <AccordionHeader icon={<ArrowSplitRegular />}>
                Alternative routes ({procedure.alternativeRoutes.length})
              </AccordionHeader>
              <AccordionPanel>
                <div className={styles.pill} style={{ paddingTop: tokens.spacingVerticalS }}>
                  {procedure.alternativeRoutes.map((r, i) => (
                    <Badge key={i} appearance="outline" size="medium">{r}</Badge>
                  ))}
                </div>
              </AccordionPanel>
            </AccordionItem>
          )}
        </Accordion>
      )}

      {/* Related forms */}
      {formIds.length > 0 && (
        <div className={styles.section}>
          <Text className={styles.sectionTitle}>Related forms / templates</Text>
          <div className={styles.pill}>
            {formIds.map((f, i) => {
              const tpl = TEMPLATES.find((t) => t.id === f)
              return (
                <Link
                  key={i}
                  to={`/search?q=${encodeURIComponent(f)}`}
                  title={tpl?.title}
                  style={{ color: "var(--tmhl-accent)", fontWeight: 600, fontSize: 13, marginRight: 16 }}
                >
                  {f}{tpl ? ` · ${tpl.title}` : ""}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Warning for unverified deadlines */}
      {steps.some(s => s.deadlines.some(d => !d.verified)) && (
        <MessageBar intent="info">
          <MessageBarBody>
            <WarningRegular style={{ marginRight: "4px" }} />
            <strong>Deadline notice:</strong> Deadlines shown are reference figures. Confirm current statutory and local rule requirements before advising clients or setting calendar dates.
          </MessageBarBody>
        </MessageBar>
      )}
    </div>
  )
}
