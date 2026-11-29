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
  PhoneRegular,
  VehicleCarRegular,
  BuildingRegular,
  PersonRegular,
  ArrowRoutingRegular,
  LocationRegular,
} from "@fluentui/react-icons"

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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  serviceCard: {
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
  phoneBox: {
    background: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalS,
    fontFamily: "monospace",
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightSemibold,
  },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
  },
  sectionTitle: {
    marginBottom: tokens.spacingVerticalS,
  },
  stepList: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    paddingLeft: "0",
    listStyle: "none",
  },
  step: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    alignItems: "flex-start",
  },
  stepNumber: {
    minWidth: "28px",
    height: "28px",
    borderRadius: 0,
    background: "transparent",
    color: "var(--tmhl-gold)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase200,
    flexShrink: 0,
  },
})

const CRISIS_SERVICES = [
  {
    id: "metro-crisis",
    name: "Metrocare Crisis Line",
    icon: <PhoneRegular />,
    type: "24/7 Crisis Hotline",
    desc: "Dallas County's primary mental health crisis line. First call for crisis referrals, mobile crisis response, and emergency psychiatric services coordination. Also accessible via 988.",
    phone: "(214) 743-1200",
    hours: "24 hours, 7 days a week",
    address: null,
    status: "unverified-draft",
  },
  {
    id: "988",
    name: "988 Suicide & Crisis Lifeline",
    icon: <PhoneRegular />,
    type: "National / Local Routing",
    desc: "Calls and texts to 988 are routed to local crisis centers. Dallas County callers are routed to Metrocare. Available for mental health crises beyond suicidality.",
    phone: "988",
    hours: "24 hours, 7 days a week",
    address: null,
    status: "verified-public",
  },
  {
    id: "metro-mobile",
    name: "Metrocare Mobile Crisis",
    icon: <VehicleCarRegular />,
    type: "Mobile Crisis Response",
    desc: "Mobile crisis team deployed through the Metrocare crisis line. Dispatched to persons in mental health crisis in the community. Coordinates with Dallas Police CIT program.",
    phone: "(214) 743-1200",
    hours: "Available through crisis line; hours may vary",
    address: null,
    status: "unverified-draft",
  },
  {
    id: "parkland-bh",
    name: "Parkland Behavioral Health Center",
    icon: <BuildingRegular />,
    type: "Public Inpatient / ED",
    desc: "Primary public psychiatric inpatient facility for Dallas County. Receives most Ch. 573 emergency detentions. The psychiatric emergency department accepts walk-ins and law enforcement transfers.",
    phone: "(214) 590-8000",
    hours: "Emergency services 24/7; administrative Mon–Fri 8:00–5:00",
    address: "5200 Harry Hines Blvd., Dallas, TX 75235",
    status: "unverified-draft",
  },
  {
    id: "dallas-deflects",
    name: "Dallas Deflects",
    icon: <ArrowRoutingRegular />,
    type: "Pre-Arrest Diversion",
    desc: "Law enforcement diversion program operated in partnership with Metrocare. CIT officers divert persons in mental health crisis to treatment at the point of contact — before arrest. Not a court-based program.",
    phone: null,
    hours: "Activated through law enforcement contact",
    address: null,
    status: "unverified-draft",
  },
  {
    id: "dpd-cit",
    name: "Dallas Police CIT Program",
    icon: <PersonRegular />,
    type: "Law Enforcement Response",
    desc: "Crisis Intervention Team-trained Dallas Police officers. Respond to mental health crisis calls and coordinate with Metrocare for mobile crisis deployment and Ch. 573 emergency detentions.",
    phone: "(214) 671-3001",
    hours: "Emergency: 911",
    address: null,
    status: "unverified-draft",
  },
]

const CH573_STEPS = [
  {
    n: "1",
    title: "Peace Officer Initiates Emergency Detention",
    body: "A peace officer (DPD or other) may apprehend and transport without a warrant if they have reason to believe the person has a mental illness and poses a substantial risk of harm to themselves or others. Authority: Tex. Health & Safety Code § 573.001.",
  },
  {
    n: "2",
    title: "Transport to Receiving Facility",
    body: "In Dallas County, the typical receiving facility for Ch. 573 apprehensions is Parkland Behavioral Health. Transport must be to the nearest appropriate facility. The officer files a written report (§ 573.002).",
  },
  {
    n: "3",
    title: "Facility Medical Examination",
    body: "Within 12 hours of arrival, a physician must examine the person. The physician determines whether inpatient care is necessary (§ 573.021). If not, the person must be released.",
  },
  {
    n: "4",
    title: "48-Hour Limit",
    body: "Emergency detention without a warrant may not exceed 48 hours unless a Ch. 574 application has been filed and the court orders temporary inpatient services (§ 573.022). Attorney contact: notify the facility that you represent the patient and request access under § 574.003(c).",
  },
  {
    n: "5",
    title: "Transition to Ch. 574 (If Applicable)",
    body: "If the treating facility determines inpatient commitment is warranted, an application for court-ordered mental health services under Ch. 574 must be filed in the Dallas County Probate Court. The 48-hour clock continues to run.",
  },
]

export default function DallasCrisisPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Crisis Services</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>Dallas County Crisis Services</Title1>
        <Body1>
          Dallas County has a layered crisis response system coordinated primarily through Metrocare
          Services (the LMHA) and the Dallas Police Department's Crisis Intervention Team program. The
          Dallas Deflects program provides pre-arrest diversion at the law enforcement contact point.
          Parkland Behavioral Health is the primary public inpatient psychiatric facility.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification required.</Body1Strong> Phone numbers and program details are
          unverified drafts. Confirm all contact information with official sources before professional reliance.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Crisis Services & Programs</Title2>
        <div className={styles.grid}>
          {CRISIS_SERVICES.map((s) => (
            <Card key={s.id} className={styles.serviceCard}>
              <CardHeader
                image={s.icon}
                header={<Body1Strong>{s.name}</Body1Strong>}
                description={
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                    <Badge appearance="tint" size="small">{s.type}</Badge>
                    {s.status === "verified-public" && (
                      <Badge appearance="tint" color="success" size="small">Verified</Badge>
                    )}
                  </div>
                }
              />
              <div className={styles.cardBody}>
                <Body1>{s.desc}</Body1>
                {s.phone && (
                  <div className={styles.phoneBox}>{s.phone}</div>
                )}
                {s.address && (
                  <div className={styles.contactLine}>
                    <LocationRegular />
                    <span>{s.address}</span>
                  </div>
                )}
                <div className={styles.contactLine}>
                  <span>⏰ {s.hours}</span>
                </div>
                {s.status === "unverified-draft" && (
                  <div className={styles.unverifiedNote}>
                    ⚠ Unverified — confirm before use
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="ch573-process">
          <AccordionHeader icon={<BuildingRegular />}>
            Dallas County Ch. 573 Emergency Detention Process
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ marginBottom: tokens.spacingVerticalS }}>
              The following summarizes how Ch. 573 emergency detention typically proceeds in Dallas County.
              All content is a draft based on Texas law and must be verified against current local practice.
            </Body1>
            <ol className={styles.stepList}>
              {CH573_STEPS.map((step) => (
                <li key={step.n} className={styles.step}>
                  <div className={styles.stepNumber}>{step.n}</div>
                  <div>
                    <Body1Strong style={{ display: "block" }}>{step.title}</Body1Strong>
                    <Body1>{step.body}</Body1>
                  </div>
                </li>
              ))}
            </ol>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="attorney-crisis">
          <AccordionHeader icon={<PersonRegular />}>
            Attorney Response to a Crisis Detention Call
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Client Is Under Ch. 573 Detention:</Body1Strong> You have 48 hours
                (from apprehension) before the facility must release or file a Ch. 574 application.
                Contact the facility immediately to assert access rights under § 574.003(c) —
                this requires you to identify yourself as the patient's attorney and state your
                representation. Call the Parkland legal department or patient advocate, not the
                nursing station.
              </Body1>
              <Body1>
                <Body1Strong>Client Is Being Evaluated:</Body1Strong> You are entitled to a
                confidential attorney-client communication. The facility may not refuse attorney
                access under the guise of treatment concerns without clear legal authority. If
                refused, escalate to the facility's privacy officer and, if necessary, seek an
                emergency order from the Probate Court.
              </Body1>
              <Body1>
                <Body1Strong>Ch. 574 Application Has Been Filed:</Body1Strong> Request the cause
                number from the Probate Court clerk. Review the application and physician certificates.
                A probable cause hearing must be held within 72 hours if the patient is detained
                pending hearing. Confirm hearing date and time with the clerk.
              </Body1>
              <Body1>
                <Body1Strong>See also:</Body1Strong> HIPAA and attorney access — the hospital HIPAA
                scenario in the Attorney Access module for phone scripts and legal authority.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

