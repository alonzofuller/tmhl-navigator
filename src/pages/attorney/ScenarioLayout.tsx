import { Link } from "react-router-dom"
import {
  Text,
  MessageBar,
  MessageBarBody,
  makeStyles,
  tokens,
  Divider,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import type { ReactNode } from "react"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  stepList: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
  step: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    padding: tokens.spacingHorizontalL,
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    borderLeft: "3px solid var(--tmhl-gold)",
  },
  stepNum: {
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
  stepBody: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalXS },
  actions: {
    marginLeft: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  docList: { display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap", marginTop: tokens.spacingVerticalXS },
  phoneScript: {
    background: tokens.colorNeutralBackground3,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalM,
    fontFamily: "monospace",
    fontSize: tokens.fontSizeBase200,
    whiteSpace: "pre-wrap",
    borderLeft: `3px solid ${tokens.colorNeutralStroke1}`,
  },
})

export interface Step {
  number: number
  title: string
  description: string
  actions: string[]
  authority?: string
  docs?: string[]
  phoneScript?: string
  isDecision?: boolean
  branches?: string[]
  warning?: string
}

interface ScenarioLayoutProps {
  badge: string
  title: string
  subtitle: string
  situation: string
  steps: Step[]
  escalation?: string[]
  relatedScenarios?: Array<{ label: string; path: string }>
  children?: ReactNode
}

function StepCard({ step, styles }: { step: Step; styles: ReturnType<typeof useStyles> }) {
  return (
    <div className={styles.step} style={step.isDecision ? { borderLeftColor: tokens.colorPaletteMarigoldBorder2 } : undefined}>
      <div className={styles.stepNum}>{step.number}</div>
      <div className={styles.stepBody}>
        <Text weight="semibold" size={400}>{step.title}</Text>
        {step.isDecision && <Badge appearance="tint" color="warning" size="small">Decision point</Badge>}
        <Text size={300} style={{ color: tokens.colorNeutralForeground2 }}>{step.description}</Text>
        {step.actions.length > 0 && (
          <ul className={styles.actions}>
            {step.actions.map((a, i) => <li key={i}><Text size={300}>{a}</Text></li>)}
          </ul>
        )}
        {step.authority && (
          <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>Authority: {step.authority}</Text>
        )}
        {step.docs && step.docs.length > 0 && (
          <div className={styles.docList}>
            {step.docs.map((d) => <Badge key={d} appearance="outline" size="small">{d}</Badge>)}
          </div>
        )}
        {step.phoneScript && (
          <div>
            <Text size={200} weight="semibold" style={{ color: tokens.colorNeutralForeground3 }}>Sample language:</Text>
            <div className={styles.phoneScript}>{step.phoneScript}</div>
          </div>
        )}
        {step.branches && step.branches.length > 0 && (
          <div style={{ marginTop: tokens.spacingVerticalXS }}>
            {step.branches.map((b, i) => <Text key={i} size={300} style={{ display: "block", color: tokens.colorNeutralForeground2 }}>→ {b}</Text>)}
          </div>
        )}
        {step.warning && (
          <MessageBar intent="warning" style={{ marginTop: tokens.spacingVerticalXS }}>
            <MessageBarBody><Text size={200}>{step.warning}</Text></MessageBarBody>
          </MessageBar>
        )}
      </div>
    </div>
  )
}

export function ScenarioLayout({ badge, title, subtitle, situation, steps, escalation, relatedScenarios, children }: ScenarioLayoutProps) {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>{title}</span>
      </div>

      <div>
        <div style={{ display: "flex", alignItems: "center", gap: tokens.spacingHorizontalS, marginBottom: tokens.spacingVerticalXS }}>
          <Badge appearance="tint" color="brand">{badge}</Badge>
          <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
        </div>
        <Text as="h1" size={700} weight="semibold">{title}</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>{subtitle}</Text>
      </div>

      <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL, borderLeft: "3px solid var(--tmhl-gold)" }}>
        <Text weight="semibold" size={300}>Situation</Text>
        <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>{situation}</Text>
      </div>

      {children}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Step-by-step procedure</Text>
      <div className={styles.stepList}>
        {steps.map((s) => <StepCard key={s.number} step={s} styles={styles} />)}
      </div>

      {escalation && escalation.length > 0 && (
        <>
          <Divider />
          <Accordion>
            <AccordionItem value="escalation">
              <AccordionHeader>Escalation pathway</AccordionHeader>
              <AccordionPanel>
                <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
                  {escalation.map((e, i) => <Text key={i} size={300}>→ {e}</Text>)}
                </div>
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </>
      )}

      {relatedScenarios && relatedScenarios.length > 0 && (
        <>
          <Divider />
          <div>
            <Text size={300} weight="semibold">Related scenarios</Text>
            <div style={{ display: "flex", gap: tokens.spacingHorizontalM, flexWrap: "wrap", marginTop: tokens.spacingVerticalXS }}>
              {relatedScenarios.map((r) => (
                <Link key={r.path} to={r.path} style={{ color: "var(--tmhl-gold)", textDecoration: "none", fontSize: tokens.fontSizeBase300 }}>→ {r.label}</Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

