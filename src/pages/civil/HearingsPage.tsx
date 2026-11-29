import {
  Text,
  makeStyles,
  tokens,
  Divider,
  MessageBar,
  MessageBarBody,
  TabList,
  Tab,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"
import { useState } from "react"
import { getProcedureById } from "../../data"
import { ProcedureWorkflow } from "../../components/shared/ProcedureWorkflow"
import { StatuteCard } from "../../components/shared/StatuteCard"
import { STATUTES } from "../../data/statutes"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  statutes: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
})

const HEARING_STATUTE_IDS = [
  "STAT-HSC-574-025", "STAT-HSC-574-031", "STAT-HSC-574-034",
]

export function HearingsPage() {
  const styles = useStyles()
  const [tab, setTab] = useState<"pc" | "final">("pc")

  const p010 = getProcedureById("PROC-010")
  const p011 = getProcedureById("PROC-011")
  const p012 = getProcedureById("PROC-012")
  const p013 = getProcedureById("PROC-013")
  const statutes = HEARING_STATUTE_IDS.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Commitment Hearings</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Commitment Hearings</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Ch. 574 — Probable cause hearing (72 hr), final commitment hearing (14 days), jury trial, evidence standards.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 574</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <TabList
        selectedValue={tab}
        onTabSelect={(_, data) => setTab(data.value as "pc" | "final")}
      >
        <Tab value="pc">Probable Cause Hearing (72 hr)</Tab>
        <Tab value="final">Final Commitment Hearing (14 days)</Tab>
      </TabList>

      {tab === "pc" && (
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM }}>
          <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL, borderLeft: "3px solid var(--tmhl-gold)" }}>
            <Text weight="semibold">Probable cause hearing — key facts</Text>
            <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
              Must be held within 72 hours of the OPC (excluding Sundays and legal holidays) under § 574.025. The standard is probable cause to believe the proposed patient meets the criteria for temporary mental health services. This is a screening hearing, not the full merits determination. If probable cause is found, the case proceeds to the final hearing. If not found, the person must be released.
            </Text>
          </div>
          {[p010, p011].map((p) => p && (
            <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
              <ProcedureWorkflow procedure={p} />
            </div>
          ))}
        </div>
      )}

      {tab === "final" && (
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM }}>
          <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL, borderLeft: "3px solid var(--tmhl-gold)" }}>
            <Text weight="semibold">Final hearing — key facts</Text>
            <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
              Must be held within 14 days of the probable cause hearing under § 574.031. The proposed patient has the right to a jury trial (§ 574.031(c)). The standard is "clear and convincing evidence" that the person meets the criteria for COMS. The court may order: temporary inpatient (up to 90 days), temporary outpatient (up to 90 days), extended inpatient (up to 12 months per § 574.035), or extended outpatient (up to 12 months per § 574.0345). If criteria not met, application must be denied.
            </Text>
          </div>
          {[p012, p013].map((p) => p && (
            <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
              <ProcedureWorkflow procedure={p} />
            </div>
          ))}
        </div>
      )}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable statutes</Text>
      <div className={styles.statutes}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>

      <MessageBar intent="info">
        <MessageBarBody>
          <strong>Jury trial:</strong> The proposed patient may demand a jury trial under § 574.031(c). The jury determines whether the criteria for commitment are met; the judge determines the type of order. A timely jury demand must be made — confirm local rules for the deadline. The right to jury trial applies only to the final hearing, not the probable cause hearing.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

