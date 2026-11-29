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
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: tokens.spacingHorizontalM,
  },
})

const MED_STATUTE_IDS = [
  "STAT-HSC-576-021", "STAT-HSC-574-104", "STAT-HSC-574-106",
]

export function MedicationPage() {
  const styles = useStyles()
  const p020 = getProcedureById("PROC-020")
  const statutes = MED_STATUTE_IDS.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/civil" style={{ color: "inherit" }}>Civil Mental Health</Link>
        <span>›</span>
        <span>Involuntary Medication</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Involuntary Medication</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          §§ 574.104–.106 — Court-ordered medication, capacity determination, patient rights.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">§§ 574.104–.106</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div className={styles.box}>
        <Text as="h2" size={400} weight="semibold">Two-step process: capacity + court order</Text>
        <Text size={300} style={{ color: tokens.colorNeutralForeground2, display: "block", marginTop: tokens.spacingVerticalS }}>
          Texas follows a two-step process before medication may be administered without consent. First, the treating physician or facility must make a clinical determination that the patient lacks the capacity to make an informed decision about medication (§ 574.104). Second, if the patient objects or the clinical determination of incapacity is made, a court order must be obtained (§ 574.106). The court must find, by clear and convincing evidence, that: (1) the patient lacks capacity; (2) the medication is in the patient's best interest; and (3) no less restrictive alternative will achieve the same treatment goal.
        </Text>
      </div>

      <div className={styles.twoCol}>
        <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM }}>
          <Text weight="semibold" size={300}>§ 574.104 — Capacity determination</Text>
          <Text size={200} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground3 }}>
            Clinical finding by treating physician. Must document: nature of condition; proposed medication; risks and benefits; alternatives; why patient lacks capacity.
          </Text>
        </div>
        <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM }}>
          <Text weight="semibold" size={300}>§ 574.106 — Court order for medication</Text>
          <Text size={200} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground3 }}>
            Filed by treating physician. Heard by probate court. Patient has right to counsel (§ 576.006) and to contest. Clear and convincing standard. Order may specify drugs, dosages, routes. Duration: may not exceed current commitment period.
          </Text>
        </div>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Procedure</Text>
      {p020 && (
        <div style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
          <ProcedureWorkflow procedure={p020} />
        </div>
      )}

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable statutes</Text>
      <div className={styles.statutes}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Patient rights:</strong> A patient who objects to medication has the right to appointed or retained counsel for the medication hearing (§ 576.006). Hospitalization alone does not establish incapacity (§ 576.002). An attorney representing a patient in a medication proceeding should independently evaluate the clinical determination and obtain a second opinion where warranted.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

