import {
  Text,
  makeStyles,
  tokens,
  Divider,
  MessageBar,
  MessageBarBody,
  Card,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"
import { getProcedureById } from "../../data"
import { ProcedureWorkflow } from "../../components/shared/ProcedureWorkflow"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  compareGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM },
  compareCard: { padding: tokens.spacingHorizontalL, display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS },
})

export function WarrantsPage() {
  const styles = useStyles()
  const p006 = getProcedureById("PROC-006")
  const p007 = getProcedureById("PROC-007")

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Mental Health Warrants</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Mental Health Warrants</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Ch. 573 & 574 — Emergency detention warrants and Order of Protective Custody issued by magistrates and probate courts.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 573–574</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      {/* Comparison */}
      <div className={styles.compareGrid}>
        <Card className={styles.compareCard} style={{ borderLeft: "3px solid var(--tmhl-gold)" }}>
          <Text weight="semibold" size={400}>Emergency Detention Warrant (§ 573.011)</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Filed by: any adult person</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Issued by: magistrate (any county justice, municipal judge, county judge, district judge)</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Standard: imminent danger + mental illness + no less restrictive alternative</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Detention limit: 48 hours without court order</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Next step: emergency detention → Ch. 574 application</Text>
        </Card>
        <Card className={styles.compareCard} style={{ borderLeft: "3px solid var(--tmhl-silver)" }}>
          <Text weight="semibold" size={400}>Order of Protective Custody (§ 574.021)</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Filed by: applicant under Ch. 574</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Issued by: probate court (or statutory county court with probate jurisdiction)</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Standard: probable cause + substantial risk of harm to self or others</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Detention: until probable cause hearing (within 72 hours)</Text>
          <Text size={300} style={{ color: tokens.colorNeutralForeground3 }}>Next step: probable cause hearing → final hearing</Text>
        </Card>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedures</Text>
      {[p006, p007].map((p) => p && (
        <div key={p.id} style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p} />
        </div>
      ))}

      <MessageBar intent="info">
        <MessageBarBody>
          <strong>Local practice note:</strong> Dallas and Harris County have specific warrant intake processes — a written application and sworn statement of facts must be presented to the duty magistrate or probate court. Contact the county mental health clerk directly for local forms and submission procedures. See <Link to="/contacts">Professional Directory</Link> for local contacts.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

