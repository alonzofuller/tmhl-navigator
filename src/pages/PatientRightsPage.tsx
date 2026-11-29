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
  Divider,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import { StatuteCard } from "../components/shared/StatuteCard"
import { STATUTES } from "../data/statutes"

const useStyles = makeStyles({
  root: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalL, maxWidth: "100%" },
  rightsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: tokens.spacingHorizontalM },
  rightCard: {
    background: tokens.colorNeutralBackground2,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingHorizontalL,
    borderLeft: "3px solid var(--tmhl-gold)",
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
  },
  statuteList: { display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM },
})

const CH576_STATUTE_IDS = [
  "STAT-HSC-576-001",
  "STAT-HSC-576-002",
  "STAT-HSC-576-006",
  "STAT-HSC-576-007",
  "STAT-HSC-576-009",
  "STAT-HSC-576-021",
]

const RIGHTS_SUMMARY = [
  {
    title: "Right to humane treatment",
    citation: "§ 576.001",
    summary: "Patients have the right to humane care and treatment in the least restrictive setting appropriate.",
  },
  {
    title: "Presumption of competency",
    citation: "§ 576.002",
    summary: "Hospitalization alone does not establish legal incapacity. A patient retains all legal rights unless adjudicated incompetent.",
  },
  {
    title: "Right to counsel",
    citation: "§ 576.006",
    summary: "A patient in a commitment proceeding has the right to representation by counsel. The court must appoint counsel if the patient cannot afford one.",
  },
  {
    title: "Right to communicate",
    citation: "§ 576.007",
    summary: "A patient has the right to communicate with the outside world, including attorneys and family members, subject to reasonable facility rules.",
  },
  {
    title: "Right to treatment",
    citation: "§ 576.009",
    summary: "A patient has the right to receive appropriate treatment for the mental illness that resulted in the commitment.",
  },
  {
    title: "Right to medication consent",
    citation: "§ 576.021",
    summary: "A patient has the right to refuse medication unless a court has ordered medication under §§ 574.104–.106 or an emergency exists.",
  },
  {
    title: "Right to discharge request",
    citation: "§ 572.004",
    summary: "A voluntary patient may request discharge at any time. The facility must release within 4 hours or initiate emergency detention.",
  },
  {
    title: "Right to independent evaluation",
    citation: "§ 574.031(b)",
    summary: "A proposed patient may request an independent psychiatric evaluation before the final hearing.",
  },
]

const ATTORNEY_ACTIONS = [
  {
    value: "access",
    header: "Obtaining access to a patient in a facility",
    content: "Contact the facility legal department and state you are retained or appointed counsel. Cite § 574.003(c) — counsel for a proposed patient has access rights. If refused, escalate to the facility's privacy officer, then to the court. Document all refusals in writing.",
  },
  {
    value: "consent",
    header: "Challenging medication without consent",
    content: "If a patient objects to medication and no court order exists, file an emergency motion for injunction or raise it at the next scheduled hearing. Contact the facility's physician in writing asking for the legal authority for administration. Cite § 576.021 (right to refuse) and §§ 574.104–.106 (court order required).",
  },
  {
    value: "counsel",
    header: "Ensuring right to counsel is honored",
    content: "If a patient tells you they were not appointed counsel before the probable cause hearing, check the clerk's docket. File a motion challenging the hearing and request a new one if the right to counsel was not honored. Cite § 574.003 and § 576.006.",
  },
  {
    value: "jury",
    header: "Demanding a jury trial",
    content: "A jury trial demand must be timely — confirm local rules for the deadline from probable cause hearing date. The demand must be in writing. The right is to have a jury determine whether commitment criteria are met; the judge still determines the type of order.",
  },
]

export function PatientRightsPage() {
  const styles = useStyles()
  const statutes = CH576_STATUTE_IDS.map((id) => STATUTES.find((s) => s.id === id)).filter(Boolean)

  return (
    <div className={styles.root}>
      <div>
        <Text as="h1" size={700} weight="semibold">Patient Rights — Chapter 576</Text>
        <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
          Rights of persons receiving mental health services under Title 7, Texas Health &amp; Safety Code.
        </Text>
      </div>

      <div style={{ display: "flex", gap: tokens.spacingHorizontalS, flexWrap: "wrap" }}>
        <Badge appearance="tint" color="success">Ch. 576</Badge>
        <Badge appearance="tint" color="brand">Civil</Badge>
        <Badge appearance="tint">Statewide</Badge>
        <Badge appearance="tint" color="warning">Draft — not attorney-reviewed</Badge>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <strong>Chapter 576 presumption:</strong> Receiving mental health services does not affect a person's legal rights. A patient retains full legal capacity unless a court has specifically adjudicated the person incompetent in a separate guardianship or other proceeding. Hospitalization alone is NOT evidence of incompetency (§ 576.002).
        </MessageBarBody>
      </MessageBar>

      <Text as="h2" size={500} weight="semibold">Rights at a glance</Text>
      <div className={styles.rightsGrid}>
        {RIGHTS_SUMMARY.map((r) => (
          <div key={r.citation} className={styles.rightCard}>
            <Text weight="semibold" size={300}>{r.title}</Text>
            <Badge appearance="tint" size="small" color="success">{r.citation}</Badge>
            <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{r.summary}</Text>
          </div>
        ))}
      </div>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Attorney actions — honoring patient rights</Text>
      <Accordion multiple>
        {ATTORNEY_ACTIONS.map((a) => (
          <AccordionItem key={a.value} value={a.value}>
            <AccordionHeader>{a.header}</AccordionHeader>
            <AccordionPanel>
              <Text size={300}>{a.content}</Text>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>

      <Divider />
      <Text as="h2" size={500} weight="semibold">Chapter 576 statutes</Text>
      <div className={styles.statuteList}>
        {statutes.map((s) => s && <StatuteCard key={s.id} statute={s} />)}
      </div>
    </div>
  )
}

