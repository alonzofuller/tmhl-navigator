import {
  Text,
  makeStyles,
  tokens,
  MessageBar,
  MessageBarBody,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  recordGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: tokens.spacingHorizontalM },
  record: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM, borderLeft: "3px solid var(--tmhl-gold)", display: "flex", flexDirection: "column", gap: tokens.spacingVerticalXS },
})

const RECORD_TYPES = [
  { type: "Court records", items: ["Application for COMS (§ 574.011)", "Medical certificates (§ 574.011)", "Order of Protective Custody", "Probable cause order", "Final commitment order", "Any evaluations filed with the court"] },
  { type: "Facility — clinical", items: ["Admission paperwork", "Treatment plan", "Progress notes (may require court order)", "Medication records", "Discharge plan"] },
  { type: "Facility — legal/administrative", items: ["Facility-issued commitment paperwork", "Notice of hearing served on patient", "Any correspondence with the court"] },
  { type: "Prior proceedings", items: ["Prior commitment orders", "Prior evaluations", "Prior appointed counsel's file"] },
]

const REQUEST_CONTACTS = [
  { who: "Court records", contact: "Probate court clerk, mental health division" },
  { who: "Facility admission/detention records", contact: "Facility legal/privacy department — cite § 574.003(c)" },
  { who: "Clinical records", contact: "Facility HIM (Health Information Management) / Release of Information" },
  { who: "Emergency detention records (§ 573)", contact: "Law enforcement agency + facility" },
  { who: "Prior appointed counsel's file", contact: "Prior appointed counsel directly" },
]

export function RecordsPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>Records Access</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Medical Records Access</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          What records to request, from whom, and on what legal authority — in a civil mental health commitment proceeding.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">§ 574.003(c) • HIPAA • H.S.C. § 611</Badge>
        <Badge appearance="tint" color="brand">Attorney Access</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <Text as="h2" size={500} weight="semibold">Priority records to request</Text>
      <div className={styles.recordGrid}>
        {RECORD_TYPES.map((rt) => (
          <div key={rt.type} className={styles.record}>
            <Text weight="semibold" size={300}>{rt.type}</Text>
            {rt.items.map((item) => <Text key={item} size={200} style={{ color: tokens.colorNeutralForeground3 }}>• {item}</Text>)}
          </div>
        ))}
      </div>

      <Text as="h2" size={500} weight="semibold">Where to request</Text>
      <Accordion>
        {REQUEST_CONTACTS.map((rc) => (
          <AccordionItem key={rc.who} value={rc.who}>
            <AccordionHeader>{rc.who}</AccordionHeader>
            <AccordionPanel><Text size={300}>{rc.contact}</Text></AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>

      <MessageBar intent="info">
        <MessageBarBody>
          <strong>Legal authority:</strong> Request records from the facility legal department in writing, citing H.S.C. § 574.003(c) as proposed patient's counsel. For clinical records, also cite 45 C.F.R. § 164.512(e) (judicial proceedings). If refused, seek a court order. See <Link to="/attorney/hospital-cites-hipaa">Scenario 4</Link> for the HIPAA refusal workflow.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

