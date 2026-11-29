import {
  makeStyles,
  tokens,
  Title1,
  Title2,
  Body1,
  Body1Strong,
  Card,
  CardHeader,
  MessageBar,
  MessageBarBody,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  ScalesRegular,
  PersonRegular,
  PhoneRegular,
  LocationRegular,
  BuildingRegular,
  InfoRegular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"

const useStyles = makeStyles({
  page: {
    maxWidth: "100%",
    margin: "0 auto",
    padding: tokens.spacingVerticalXL,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXL,
  },
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginBottom: tokens.spacingVerticalS,
  },
  courtGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  courtCard: { borderLeft: `4px solid var(--tmhl-gold)` },
  cardBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  contactLine: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "flex-start",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
  },
  sectionTitle: { marginBottom: tokens.spacingVerticalS },
  primaryCourtBadge: {
    background: "var(--tmhl-gold)",
    color: tokens.colorNeutralForegroundInverted,
    borderRadius: tokens.borderRadiusMedium,
    padding: `2px ${tokens.spacingHorizontalS}`,
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
    display: "inline-block",
    marginBottom: tokens.spacingVerticalXS,
  },
})

const COURTS = [
  {
    id: "prob3",
    name: "Harris County Probate Court No. 3",
    primary: true,
    type: "Civil Commitment (Designated Mental Health Court)",
    jurisdiction: "THE designated mental health probate court for Harris County. Handles all Ch. 574 civil commitment proceedings, OPC hearings, medication orders (§ 574.106), and extended services. All mental health applications are filed here.",
    address: "201 Caroline St., Suite 800, Houston, TX 77002",
    phone: "(713) 274-8574",
    hours: "Monday–Friday 8:00 AM–4:30 PM",
    notes: "Unlike Dallas County, Harris County has a single designated mental health court. All Ch. 574 applications are filed in Probate Court No. 3. The mental health clerk maintains the docket separately.",
  },
  {
    id: "county-atty",
    name: "Harris County Attorney's Office",
    primary: false,
    type: "Civil Commitment Prosecution",
    jurisdiction: "Files and prosecutes Ch. 574 commitment applications in Probate Court No. 3. Represents the state/county in OPC, medication, and extended services proceedings. NOT the District Attorney.",
    address: "1019 Congress St., 15th Floor, Houston, TX 77002",
    phone: "(713) 274-5100",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    notes: "The County Attorney (not DA) is the opposing party in civil commitment matters. Contact the Mental Health Division directly for case coordination.",
  },
  {
    id: "criminal-courts",
    name: "Harris County Criminal Courts",
    primary: false,
    type: "Criminal / Specialty Dockets",
    jurisdiction: "Harris County has multiple criminal courts with mental health specialty dockets, including felony and misdemeanor mental health courts. Handles competency, NGRI, criminal diversion. Confirm current docket assignments.",
    address: "1201 Franklin St., Houston, TX 77002",
    phone: "(713) 274-4600",
    hours: "Monday–Friday 8:00 AM–5:00 PM",
    notes: "Harris County has an extensive criminal court system. Confirm current mental health specialty court assignments and presiding judges with the court coordinator before appearing.",
  },
  {
    id: "constables",
    name: "Harris County Constable Offices",
    primary: false,
    type: "Warrant Service / Transport",
    jurisdiction: "Harris County constables serve mental health warrants from Probate Court No. 3 and provide transport for Ch. 573 emergency detentions. 8 precincts — precinct determined by address of the proposed patient.",
    address: "Varies by precinct",
    phone: "Varies by precinct — see Harris County website",
    hours: "Emergency: 911; administrative hours vary",
    notes: "The correct precinct is determined by the address where the proposed patient is located. The Probate Court No. 3 clerk can advise on the appropriate constable precinct for warrant service.",
  },
]

const HEARING_TYPES = [
  {
    type: "Probable Cause Hearing",
    trigger: "Within 72 hours of emergency detention (if patient detained pending application)",
    standard: "Probable cause to believe the person has mental illness and meets commitment criteria",
    outcome: "Court orders temporary inpatient services or dismisses application",
    authority: "§ 574.025",
    counsel: "Patient has right to counsel (§ 574.003). Public Defender or retained counsel must be notified.",
  },
  {
    type: "Final Commitment Hearing",
    trigger: "Within 14 days of application (extendable to 30 days with good cause)",
    standard: "Clear and convincing evidence of mental illness + dangerousness/deterioration/inability to care for self",
    outcome: "Court orders inpatient or outpatient services, or dismisses (up to 90 days inpatient initially)",
    authority: "§ 574.031; § 574.034",
    counsel: "Patient has right to jury on request; two physician certificates required.",
  },
  {
    type: "Medication Hearing (§ 574.106)",
    trigger: "Filed by facility — patient lacks capacity; medication appropriate and authorized",
    standard: "Clear and convincing evidence patient lacks capacity to consent and medication is in best interest",
    outcome: "Court order authorizing involuntary medication; lasts until modified or commitment ends",
    authority: "§§ 574.104–574.106",
    counsel: "Patient entitled to counsel; independent medical evaluation may be requested.",
  },
  {
    type: "Extended Services Hearing",
    trigger: "Filed before initial 90-day order expires; application for renewal",
    standard: "Same as final hearing; must show continued need for inpatient or outpatient services",
    outcome: "Renewal order up to 12 months (inpatient) or 12 months (OPC); subsequent renewals possible",
    authority: "§ 574.035; § 574.036",
    counsel: "Patient has same rights as final hearing.",
  },
]

export default function HarrisCourtsPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">Courts</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Harris County Courts</Title1>
        <Body1>
          Harris County mental health law is split between Probate Court No. 3 (all civil commitment
          matters) and the criminal courts (competency, NGRI, criminal diversion). A critical
          distinction: the County Attorney prosecutes civil commitment cases, not the District Attorney.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification required.</Body1Strong> Phone numbers, addresses, and docket
          assignments are unverified drafts. Confirm all details before appearing.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Mental Health Courts & Agencies</Title2>
        <div className={styles.courtGrid}>
          {COURTS.map((c) => (
            <Card key={c.id} className={styles.courtCard}>
              <CardHeader
                image={<ScalesRegular />}
                header={
                  <div>
                    {c.primary && <div className={styles.primaryCourtBadge}>PRIMARY MENTAL HEALTH COURT</div>}
                    <Body1Strong>{c.name}</Body1Strong>
                  </div>
                }
                description={<Badge appearance="tint" size="small">{c.type}</Badge>}
              />
              <div className={styles.cardBody}>
                <Body1>{c.jurisdiction}</Body1>
                {c.address && (
                  <div className={styles.contactLine}>
                    <LocationRegular style={{ flexShrink: 0, marginTop: "1px" }} />
                    <span>{c.address}</span>
                  </div>
                )}
                {c.phone && (
                  <div className={styles.contactLine}>
                    <PhoneRegular style={{ flexShrink: 0 }} />
                    <span>{c.phone}</span>
                  </div>
                )}
                {c.hours && (
                  <div className={styles.contactLine}>
                    <span>⏰ {c.hours}</span>
                  </div>
                )}
                <div className={styles.unverifiedNote}>⚠ {c.notes}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Ch. 574 Hearing Types</Title2>
        <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalM }}>
          {HEARING_TYPES.map((h) => (
            <Card key={h.type} className={styles.courtCard}>
              <CardHeader
                image={<PersonRegular />}
                header={<Body1Strong>{h.type}</Body1Strong>}
                description={<Badge appearance="tint" size="small">{h.authority}</Badge>}
              />
              <div className={styles.cardBody}>
                <div>
                  <Body1Strong>Trigger: </Body1Strong>
                  <Body1>{h.trigger}</Body1>
                </div>
                <div>
                  <Body1Strong>Standard: </Body1Strong>
                  <Body1>{h.standard}</Body1>
                </div>
                <div>
                  <Body1Strong>Outcome: </Body1Strong>
                  <Body1>{h.outcome}</Body1>
                </div>
                <div>
                  <Body1Strong>Counsel: </Body1Strong>
                  <Body1>{h.counsel}</Body1>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="clerk-tips">
          <AccordionHeader icon={<InfoRegular />}>
            Harris County Probate Court No. 3 Practice Notes
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Single Designated Court:</Body1Strong> Unlike Dallas County, all Harris
                County Ch. 574 mental health matters are filed in Probate Court No. 3. There is no
                need to confirm which probate court has the matter — it is always No. 3 for mental health.
              </Body1>
              <Body1>
                <Body1Strong>Mental Health Clerk:</Body1Strong> Probate Court No. 3 maintains a
                dedicated mental health clerk for Ch. 574 filings. When calling, identify yourself and
                ask for the mental health clerk specifically.
              </Body1>
              <Body1>
                <Body1Strong>County Attorney Coordination:</Body1Strong> The County Attorney files
                the application and prosecutes the commitment. If you are retained by the proposed
                patient (or family seeking commitment), coordinate with the County Attorney's Mental
                Health Division for case status.
              </Body1>
              <Body1>
                <Body1Strong>Constable Precinct:</Body1Strong> Mental health warrants from Probate
                Court No. 3 are served by the constable of the precinct where the proposed patient
                is located. The clerk can advise on the correct precinct.
              </Body1>
              <Body1>
                <Body1Strong>DRAFT NOTE:</Body1Strong> Local practice customs and administrative
                procedures for Probate Court No. 3 must be verified with the clerk or local counsel.
                See also the <Link to="/civil">Civil Mental Health module</Link> for statewide Ch. 574 framework.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="county-atty-distinction">
          <AccordionHeader icon={<BuildingRegular />}>
            County Attorney vs. District Attorney: Why It Matters
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Civil Commitment → County Attorney:</Body1Strong> The Harris County
                Attorney's Office Mental Health Division files and prosecutes Ch. 574 involuntary
                commitment applications, OPC proceedings, medication orders, and extended services.
                If your client is a proposed patient in a civil commitment, the County Attorney is
                the opposing party. Contact: (713) 274-5100 (unverified).
              </Body1>
              <Body1>
                <Body1Strong>Criminal Cases → District Attorney:</Body1Strong> The Harris County
                District Attorney handles criminal cases with mental health components — competency
                to stand trial, not guilty by reason of insanity (NGRI), and criminal diversion programs.
                Contact: (713) 274-5800 (unverified).
              </Body1>
              <Body1>
                <Body1Strong>Practical Impact:</Body1Strong> An attorney receiving a call about a
                client "committed by the County" should first confirm whether this is a civil
                commitment (Probate Court No. 3 / County Attorney) or a criminal competency matter
                (criminal court / DA). The court, applicable law, and procedure differ significantly.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

