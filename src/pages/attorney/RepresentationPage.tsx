import {
  Text,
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
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"
import { getProcedureById } from "../../data"
import { ProcedureWorkflow } from "../../components/shared/ProcedureWorkflow"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  box: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM },
})

export function RepresentationPage() {
  const styles = useStyles()
  const p1 = getProcedureById("PROC-ATT-001")

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>Representation &amp; Substitution</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">Representation &amp; Substitution of Counsel</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          How to enter a civil mental health proceeding as retained counsel — new representation vs. substituting for appointed counsel.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 574 • TRCP Rule 10</Badge>
        <Badge appearance="tint" color="brand">Attorney Access</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <div className={styles.twoCol}>
        <div className={styles.box} style={{ borderLeft: "3px solid var(--tmhl-gold)" }}>
          <Text weight="semibold">New representation (no prior counsel)</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            File a Notice of Appearance. No motion required. Serve on all parties. If the court has not yet appointed counsel, ask the court why — § 574.003 requires appointment.
          </Text>
        </div>
        <div className={styles.box} style={{ borderLeft: "3px solid var(--tmhl-silver)" }}>
          <Text weight="semibold">Substitution (replacing appointed or prior retained counsel)</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            File a Motion to Substitute under TRCP Rule 10. Both outgoing and incoming counsel should sign. If outgoing counsel will not sign, file without it and set for hearing. Court order required before substitution is complete.
          </Text>
        </div>
      </div>

      <Accordion>
        <AccordionItem value="steps">
          <AccordionHeader>Key steps for substitution (TRCP Rule 10)</AccordionHeader>
          <AccordionPanel>
            <ol style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              {[
                "Confirm client's wishes — patient (not family) is the client",
                "Contact appointed counsel; introduce yourself and obtain the file",
                "Draft and file Motion to Substitute Counsel (template REP-002)",
                "Serve on: appointed/prior counsel, state's counsel, and facility legal",
                "Obtain signed court order of substitution",
                "Send letter of representation to facility citing § 574.003(c)",
              ].map((step, i) => (
                <li key={i}><Text size={300}>{step}</Text></li>
              ))}
            </ol>
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="ethics">
          <AccordionHeader>Ethical considerations</AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Text size={300}><strong>Client identity:</strong> The patient is your client — not the family member who hired you. If the patient does not want retained counsel, you cannot substitute over the patient's objection.</Text>
              <Text size={300}><strong>Capacity:</strong> Hospitalization does not equal incapacity (§ 576.002). Take direction from your client. If capacity is genuinely in question, seek an independent evaluation before proceeding.</Text>
              <Text size={300}><strong>Transition period:</strong> Until the substitution order is entered, appointed counsel remains attorney of record. Both attorneys have obligations during this period — coordinate to avoid gaps.</Text>
              <Text size={300}><strong>Confidentiality:</strong> Information obtained from appointed counsel during the transition is covered by the attorney-client privilege in favor of the patient.</Text>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>

      {p1 && (
        <>
          <Divider />
          <Text as="h2" size={500} weight="semibold">Full procedure</Text>
          <div style={{ borderRadius: tokens.borderRadiusMedium, border: `1px solid ${tokens.colorNeutralStroke2}`, padding: tokens.spacingHorizontalL }}>
            <ProcedureWorkflow procedure={p1} />
          </div>
        </>
      )}

      <MessageBar intent="info">
        <MessageBarBody>
          Forms: <Link to="/documents">Document Center</Link> has templates REP-001 (Letter of Representation) and REP-002 (Motion to Substitute Counsel) in the attorney access section.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

