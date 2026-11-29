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
  Divider,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  breadcrumb: { display: "flex", gap: tokens.spacingHorizontalS, alignItems: "center", fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground3 },
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM },
  box: { background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalL },
})

const EXCEPTIONS = [
  {
    value: "512e",
    header: "§ 164.512(e) — Judicial and administrative proceedings",
    content: "HIPAA permits disclosures in judicial or administrative proceedings in response to a court order, subpoena, discovery request, or other lawful process. This is the primary exception applicable to civil commitment proceedings. A court-ordered access order triggers this exception.",
  },
  {
    value: "512c",
    header: "§ 164.512(c) — Oversight of the health care system",
    content: "Permits disclosures to oversight agencies for activities such as audits, investigations, inspections, and licensure. Less commonly used in commitment proceedings.",
  },
  {
    value: "508",
    header: "§ 164.508 — Patient authorization",
    content: "If the patient can and will sign a written authorization, this is a direct basis for disclosure. The authorization must include specific required elements. Use when § 574.003(c) is disputed and the patient has capacity to sign.",
  },
  {
    value: "574",
    header: "Texas H.S.C. § 574.003(c) — Counsel's statutory access right",
    content: "Texas law independent of HIPAA. Gives counsel for the proposed patient in a Ch. 574 proceeding a right of access to the patient and their records. This right does not require patient authorization and operates alongside HIPAA. Many facilities are unaware of this provision.",
  },
  {
    value: "611",
    header: "Texas H.S.C. § 611.004 — Mental health record exceptions",
    content: "Texas mental health records law has specific exceptions for disclosure, including disclosure to the client's attorney in a proceeding. This is a Texas-specific complement to HIPAA. Verify current statute text before relying on it.",
  },
]

export function HipaaPage() {
  const styles = useStyles()

  return (
    <div className={styles.root}>
      <div className={styles.breadcrumb}>
        <Link to="/attorney" style={{ color: "inherit" }}>Attorney Access</Link>
        <span>›</span>
        <span>HIPAA &amp; Confidentiality</span>
      </div>

      <div>
        <Text as="h1" size={700} weight="semibold">HIPAA &amp; Confidentiality in Mental Health Proceedings</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          HIPAA exceptions applicable to civil commitment proceedings, Texas mental health records law, and attorney access pathways.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">HIPAA 45 C.F.R. § 164</Badge>
        <Badge appearance="tint" color="success">H.S.C. §§ 574.003, 611</Badge>
        <Badge appearance="tint" color="brand">Attorney Access</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Not legal advice.</strong> HIPAA analysis requires examination of the specific facts, disclosure type, covered entity involved, and applicable law. This module provides general legal information only. Verify current regulations and consult a healthcare law specialist for complex issues.
        </MessageBarBody>
      </MessageBar>

      <div className={styles.twoCol}>
        <div className={styles.box} style={{ borderLeft: "3px solid var(--tmhl-gold)" }}>
          <Text weight="semibold">What HIPAA does NOT prohibit</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            Disclosures to the patient's attorney in a legal proceeding are generally permissible under multiple HIPAA exceptions. HIPAA is frequently misapplied as a blanket prohibition — it is not. The key is identifying the correct exception and presenting it correctly to the facility.
          </Text>
        </div>
        <div className={styles.box} style={{ borderLeft: "3px solid var(--tmhl-silver)" }}>
          <Text weight="semibold">Texas H.S.C. § 611.004 — Mental health records</Text>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalXS, color: tokens.colorNeutralForeground2 }}>
            Texas has its own mental health confidentiality statute (H.S.C. Ch. 611) that is generally more restrictive than HIPAA. Where Texas law provides stricter protections, Texas law governs. Where HIPAA provides stricter protections, HIPAA governs. Counsel must comply with both.
          </Text>
        </div>
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Applicable exceptions</Text>
      <Accordion multiple>
        {EXCEPTIONS.map((e) => (
          <AccordionItem key={e.value} value={e.value}>
            <AccordionHeader>{e.header}</AccordionHeader>
            <AccordionPanel><Text size={300}>{e.content}</Text></AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>

      <MessageBar intent="info">
        <MessageBarBody>
          For the HIPAA refusal scenario workflow, see <Link to="/attorney/hospital-cites-hipaa">Scenario 4: Hospital Cites HIPAA</Link>.
        </MessageBarBody>
      </MessageBar>
    </div>
  )
}

