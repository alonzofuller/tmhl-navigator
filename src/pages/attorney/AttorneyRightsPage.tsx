import {
  Text,
  makeStyles,
  tokens,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  MessageBar,
  MessageBarBody,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  rightsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: tokens.spacingHorizontalM },
  rightCard: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM, borderLeft: "3px solid var(--tmhl-gold)", display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS },
})

const ATTORNEY_RIGHTS = [
  { title: "Right to access the client", citation: "§ 574.003(c)", desc: "Counsel for the proposed patient may access the patient at the facility." },
  { title: "Right to access records", citation: "§ 574.003(c)", desc: "Counsel may access the patient's records in the pending proceeding." },
  { title: "Right to independent evaluation", citation: "§ 574.031(b)", desc: "Client may request an independent psychiatric evaluation before the final hearing." },
  { title: "Right to jury trial (final hearing)", citation: "§ 574.031(c)", desc: "Client has the right to a jury at the final commitment hearing." },
  { title: "Right to continuance for good cause", citation: "§ 574.031", desc: "Court may grant continuance; use when access was wrongfully denied." },
  { title: "Right to appeal", citation: "§ 574.070", desc: "A commitment order may be appealed. Time limits apply — verify current rules." },
]

const HEARING_CHECKLIST = [
  "Obtain application and both medical certificates — review for facial sufficiency",
  "Review OPC — confirm dates, signing officer's authority",
  "Contact and interview client before the hearing (§ 574.003(c))",
  "Identify weaknesses in medical certificates — are both physicians qualified? Did they examine within the required period?",
  "Assess whether outpatient services are an available alternative (§ 574.012)",
  "Consider requesting independent evaluation (§ 574.031(b))",
  "Confirm jury demand deadline under local rules if client wants jury at final hearing",
  "Review proposed patient's rights (Ch. 576) — has the facility honored them?",
  "Confirm hearing notice was properly served on the client",
  "Appear early and state attorney-client consultation occurred (or state access was improperly denied)",
]

export function AttorneyRightsPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>Patient Rights &amp; Advocacy</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Patient Rights &amp; Attorney Advocacy</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Rights of the proposed patient in a civil commitment proceeding — and the attorney's role in enforcing them.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 574 • Ch. 576</Badge>
        <Badge appearance="tint" color="brand">Attorney Advocacy</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <Text as="h2" size={500} weight="semibold">Attorney-specific rights in commitment proceedings</Text>
      <div className={styles.rightsGrid}>
        {ATTORNEY_RIGHTS.map((r) => (
          <div key={r.citation + r.title} className={styles.rightCard}>
            <Text weight="semibold" size={300}>{r.title}</Text>
            <Badge appearance="tint" size="small" color="success">{r.citation}</Badge>
            <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{r.desc}</Text>
          </div>
        ))}
      </div>

      <Accordion>
        <AccordionItem value="checklist">
          <AccordionHeader>Hearing preparation checklist (probable cause + final)</AccordionHeader>
          <AccordionPanel>
            <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              {HEARING_CHECKLIST.map((item, i) => (
                <li key={i}><Text size={300}>{item}</Text></li>
              ))}
            </ul>
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="med-certs">
          <AccordionHeader>Challenging medical certificates</AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Text size={300}><strong>Timeliness:</strong> Medical certificates must be executed within 24 hours before the application or as soon as practicable after (§ 574.011). Check the dates.</Text>
              <Text size={300}><strong>Physician qualifications:</strong> At least one certificate must be from a physician licensed in Texas. The other may be from a PhD-level psychologist. Confirm credentials.</Text>
              <Text size={300}><strong>Examination:</strong> The physician must have personally examined the patient. Review the certificate for statements about the examination. A certificate based solely on records may be challengeable.</Text>
              <Text size={300}><strong>Criteria specificity:</strong> The certificate must state which of the commitment criteria the patient meets and the factual basis. Vague or conclusory certificates may be insufficient.</Text>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>

      <MessageBar intent="info">
        <MessageBarBody>
          For Ch. 576 patient rights (humane treatment, communication, medication refusal), see the full <Link to="/rights">Patient Rights</Link> module.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

