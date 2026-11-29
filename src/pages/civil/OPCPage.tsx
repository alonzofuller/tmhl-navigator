import {
  Text,
  makeStyles,
  tokens,
  Divider,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"
import { getProcedureById } from "../../data"
import { ProcedureWorkflow } from "../../components/shared/ProcedureWorkflow"
import { StatuteCard } from "../../components/shared/StatuteCard"
import { STATUTES } from "../../data/statutes"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  statutes: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
  box: {
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
    borderLeft: "3px solid var(--tmhl-gold)",
  },
})

const OPC_STATUTE_IDS = ["STAT-HSC-574-021", "STAT-HSC-574-022", "STAT-HSC-574-025"]

export function OPCPage() {
  const styles = useStyles()
  const p008 = getProcedureById("PROC-008")
  const p009 = getProcedureById("PROC-009")
  const statutes = OPC_STATUTE_IDS.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Order of Protective Custody</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Order of Protective Custody (OPC)</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          §§ 574.021–.025 — Ex parte emergency custody order, probable cause standard, rights at OPC hearing.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">§§ 574.021–.025</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div className={styles.box}>
        <Text as="h2" size={400} weight="semibold">OPC — what it is</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, display: "block", marginTop: tokens.spacingVerticalS }}>
          An Order of Protective Custody (OPC) is an emergency detention order issued by the probate court after an application for court-ordered mental health services (COMS) has been filed under Ch. 574. It is NOT the same as an emergency detention warrant under Ch. 573. The OPC is issued ex parte — the proposed patient is not present — based on the application and medical certificates already filed. The standard is probable cause to believe the proposed patient has mental illness and presents a substantial risk of serious harm to self or others. If granted, law enforcement picks up the proposed patient and brings them to a mental health facility for evaluation pending the probable cause hearing.
        </Text>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedures</Text>
      {[p008, p009].map((p) => p && (
        <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p} />
        </div>
      ))}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable statutes</Text>
      <div className={styles.statutes}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Defense attorney:</strong> The proposed patient is entitled to representation as soon as possible after the OPC is served (§ 574.003). Contact the court's mental health clerk immediately to identify appointed counsel and to get notice of the upcoming probable cause hearing. The 72-hour clock runs from the OPC, not from facility arrival.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

