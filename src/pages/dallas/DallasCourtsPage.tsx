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
  Table,
  TableHeader,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  ScalesRegular,
  PersonRegular,
  PhoneRegular,
  LocationRegular,
  BuildingRegular,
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
  courtCard: {
    borderLeft: `4px solid var(--tmhl-gold)`,
  },
  cardBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  contactLine: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "center",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalS,
  },
  comparisonTable: {
    marginTop: tokens.spacingVerticalS,
  },
})

const COURTS = [
  {
    id: "prob1",
    name: "Dallas County Probate Court No. 1",
    type: "Civil Commitment",
    jurisdiction: "Ch. 574 commitment proceedings; OPC hearings; medication orders (§ 574.106); extended services.",
    address: "600 Commerce St., Suite 650, Dallas, TX 75202",
    phone: "(214) 653-7099",
    hours: "Mon–Fri 8:00 AM–5:00 PM",
    notes: "One of two probate courts sharing the Ch. 574 docket. Confirm assignment for the specific matter.",
    status: "unverified-draft",
  },
  {
    id: "prob2",
    name: "Dallas County Probate Court No. 2",
    type: "Civil Commitment",
    jurisdiction: "Civil commitment proceedings; guardianship matters involving mental illness. Shares the Ch. 574 docket.",
    address: "600 Commerce St., Suite 650, Dallas, TX 75202",
    phone: "(214) 653-7073",
    hours: "Mon–Fri 8:00 AM–5:00 PM",
    notes: "Shares the mental health docket with Probate Court No. 1. Verify which court has the matter.",
    status: "unverified-draft",
  },
  {
    id: "mhcourt",
    name: "Dallas County Mental Health Court",
    type: "Felony Criminal (SET)",
    jurisdiction: "Specialized felony mental health court — the SET program. Competency, diversion, treatment-based dispositions for felony defendants with serious mental illness.",
    address: "Frank Crowley Courts Building, 133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-5800",
    hours: "Mon–Fri 8:00 AM–5:00 PM",
    notes: "Confirm current presiding judge and docket day before appearing. SET has pre-plea and post-plea tracks.",
    status: "unverified-draft",
  },
  {
    id: "misd",
    name: "Dallas County Criminal Courts at Law",
    type: "Misdemeanor MH Docket",
    jurisdiction: "Misdemeanor cases with mental illness; mental health PR bonds; misdemeanor diversion. Confirm current docket assignment.",
    address: "133 N. Industrial Blvd., Dallas, TX 75207",
    phone: "(214) 653-5800",
    hours: "Mon–Fri 8:00 AM–5:00 PM",
    notes: "Docket assignment changes periodically — verify which Criminal Court at Law presides over the mental health docket before filing.",
    status: "unverified-draft",
  },
]

const COMPARISON_ROWS = [
  { feature: "Governing law", civil: "Tex. Health & Safety Code Ch. 574", criminal: "TCCP Arts. 46B, 46C; Gov. Code Ch. 125" },
  { feature: "Initiating party", civil: "Applicant (LMHA, physician, peace officer, or any adult)", criminal: "Defense, prosecutor, or court" },
  { feature: "Standard", civil: "Clear and convincing evidence of mental illness + dangerousness/deterioration", criminal: "Competency to stand trial; not guilty by reason of insanity" },
  { feature: "Primary court", civil: "Probate Court No. 1 or No. 2", criminal: "Criminal District Court / Criminal Courts at Law" },
  { feature: "Counsel", civil: "§ 574.003(b) requires appointment for proposed patient", criminal: "6th Amendment / Tex. CPRC applies; defense counsel typically already appointed" },
  { feature: "Duration", civil: "Up to 90 days inpatient; renewals; OPC", criminal: "Tied to criminal case; restoration period; acquittal / disposition" },
]

export default function DallasCourtsPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Courts</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Dallas County Courts</Title1>
        <Body1>
          Dallas County mental health matters are split between the civil probate courts (civil commitment under Ch. 574)
          and the criminal courts (the SET program, competency proceedings, and misdemeanor mental health docket).
          Know which system governs the matter before filing.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification required.</Body1Strong> Phone numbers, addresses, and docket assignments are unverified drafts.
          Confirm all details with official Dallas County sources before appearing. Docket assignments change periodically.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Dallas Mental Health Courts</Title2>
        <div className={styles.courtGrid}>
          {COURTS.map((c) => (
            <Card key={c.id} className={styles.courtCard}>
              <CardHeader
                image={<ScalesRegular />}
                header={<Body1Strong>{c.name}</Body1Strong>}
                description={<Badge appearance="tint" size="small">{c.type}</Badge>}
              />
              <div className={styles.cardBody}>
                <Body1>{c.jurisdiction}</Body1>
                {c.address && (
                  <div className={styles.contactLine}>
                    <LocationRegular />
                    <span>{c.address}</span>
                  </div>
                )}
                {c.phone && (
                  <div className={styles.contactLine}>
                    <PhoneRegular />
                    <span>{c.phone}</span>
                  </div>
                )}
                {c.hours && (
                  <div className={styles.contactLine}>
                    <span>⏰ {c.hours}</span>
                  </div>
                )}
                <div className={styles.unverifiedNote}>
                  ⚠ {c.notes}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Title2 className={styles.sectionTitle}>Civil vs. Criminal Mental Health: Dallas Court Comparison</Title2>
        <Body1>Understanding which system governs the matter determines the court, applicable law, and procedure.</Body1>
        <div className={styles.comparisonTable}>
          <Table arial-label="Civil vs criminal comparison">
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Feature</TableHeaderCell>
                <TableHeaderCell>Civil Commitment (Ch. 574)</TableHeaderCell>
                <TableHeaderCell>Criminal Mental Health</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARISON_ROWS.map((r) => (
                <TableRow key={r.feature}>
                  <TableCell><Body1Strong>{r.feature}</Body1Strong></TableCell>
                  <TableCell>{r.civil}</TableCell>
                  <TableCell>{r.criminal}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="clerk-tips">
          <AccordionHeader icon={<BuildingRegular />}>
            Practice Notes: Dallas County Mental Health Clerk
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Probate Courts (Civil):</Body1Strong> The mental health clerk at the
                Dallas County Probate Courts handles Ch. 574 filings, hearing scheduling, and
                appointment of counsel. When calling about an existing matter, have the cause
                number ready. For a new application, ask the clerk which probate court is currently
                accepting new mental health filings or confirm the assignment.
              </Body1>
              <Body1>
                <Body1Strong>SET Court (Criminal):</Body1Strong> The SET program coordinator at
                the Dallas County Mental Health Court manages referrals and intake. Defense counsel
                should raise SET eligibility at arraignment or first appearance. Prosecutor consent
                is required for most tracks — contact the DA Mental Health Division directly.
              </Body1>
              <Body1>
                <Body1Strong>Misdemeanor Docket:</Body1Strong> The assignment of which Criminal Court
                at Law presides over the mental health docket changes. Call the district clerk at
                (214) 653-5800 to confirm the current presiding court before filing or appearing.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="ch574-dallas">
          <AccordionHeader icon={<PersonRegular />}>
            Dallas County Ch. 574 Civil Commitment: Local Practice Notes
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Facility:</Body1Strong> Most Ch. 574 inpatient commitments in Dallas County
                are at Parkland Behavioral Health. The court orders placement at a facility; Metrocare
                (the LMHA) coordinates the clinical certificate and application process for county-funded cases.
              </Body1>
              <Body1>
                <Body1Strong>Attorney Appointment:</Body1Strong> The court appoints counsel for proposed
                patients under § 574.003(b). The Dallas County Public Defender's Office typically handles
                appointed representation. Retained attorneys file a Notice of Representation and may need
                to file a substitution motion — see the{" "}
                <Link to="/attorney/representation">Attorney Representation Center</Link> for the full workflow.
              </Body1>
              <Body1>
                <Body1Strong>Certificates:</Body1Strong> Two physician certificates are required for
                a final commitment order (§ 574.012). The certificates must be from physicians who have
                personally examined the proposed patient within 30 days of the application.
              </Body1>
              <Body1>
                <Body1Strong>DRAFT NOTE:</Body1Strong> Local practice customs and administrative
                procedures for the Dallas County Probate Courts must be verified with the clerk
                or local counsel. This is a draft summary of general Texas law applied to Dallas.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

