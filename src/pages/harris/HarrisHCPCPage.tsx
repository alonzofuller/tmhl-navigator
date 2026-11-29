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
  BuildingRegular,
  PersonRegular,
  PhoneRegular,
  LocationRegular,
  CheckmarkCircleRegular,
  DismissCircleRegular,
  GlobeRegular,
} from "@fluentui/react-icons"
import { HARRIS_HOSPITALS } from "../../data/harris"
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
  hospitalGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  hospitalCard: { borderLeft: `4px solid var(--tmhl-gold)` },
  publicCard: { borderLeft: `4px solid var(--tmhl-gold)` },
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
  acceptsRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginTop: tokens.spacingVerticalXS,
  },
  acceptItem: {
    display: "flex",
    gap: "4px",
    alignItems: "center",
    fontSize: tokens.fontSizeBase200,
  },
  checkIcon: { color: tokens.colorPaletteGreenForeground1 },
  xIcon: { color: tokens.colorPaletteRedForeground1 },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
  },
  phoneScript: {
    background: tokens.colorNeutralBackground3,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: tokens.borderRadiusMedium,
    padding: tokens.spacingVerticalM,
    fontFamily: "monospace",
    fontSize: tokens.fontSizeBase200,
    whiteSpace: "pre-wrap",
  },
  sectionTitle: { marginBottom: tokens.spacingVerticalS },
})

function typeLabel(t: string) {
  switch (t) {
    case "public-psychiatric": return "Public Psychiatric"
    case "private-psychiatric": return "Private Psychiatric"
    case "general-with-psych": return "General Hospital (Psych Unit)"
    case "community": return "Community / Crisis"
    default: return t
  }
}

export default function HarrisHCPCPage() {
  const styles = useStyles()

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">HCPC & Facilities</Badge>
          <Badge appearance="outline" color="danger">DRAFT</Badge>
        </div>
        <Title1>HCPC & Harris County Psychiatric Facilities</Title1>
        <Body1>
          The UT Harris County Psychiatric Center (HCPC) is the primary public inpatient psychiatric
          facility in Harris County and the main destination for Ch. 573 emergency detentions and
          Ch. 574 court-ordered commitments. The NeuroPsychiatric Center (NPC), operated by the
          Harris Center (LMHA), provides crisis stabilization. This page covers the hospital
          directory, attorney access pathways, and facility-specific practice notes.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification Required.</Body1Strong> Hospital contact information, bed counts,
          and intake policies are unverified drafts. Confirm all details before advising clients or
          making referrals. Facility policies change.
        </MessageBarBody>
      </MessageBar>

      <div>
        <Title2 className={styles.sectionTitle}>Harris County Psychiatric Facility Directory</Title2>
        <div className={styles.hospitalGrid}>
          {HARRIS_HOSPITALS.map((h) => (
            <Card key={h.id} className={styles.hospitalCard}>
              <CardHeader
                image={<BuildingRegular />}
                header={<Body1Strong>{h.name}</Body1Strong>}
                description={
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                    <Badge appearance="tint" size="small">{typeLabel(h.type)}</Badge>
                    {h.verificationStatus === "verified-public" && (
                      <Badge appearance="tint" color="success" size="small">Verified</Badge>
                    )}
                  </div>
                }
              />
              <div className={styles.cardBody}>
                {h.phone && (
                  <div className={styles.contactLine}>
                    <PhoneRegular style={{ flexShrink: 0 }} />
                    <span>Main: {h.phone}</span>
                  </div>
                )}
                {h.emergencyPhone && h.emergencyPhone !== h.phone && (
                  <div className={styles.contactLine}>
                    <PhoneRegular style={{ flexShrink: 0 }} />
                    <span>Emergency: {h.emergencyPhone}</span>
                  </div>
                )}
                {h.address && (
                  <div className={styles.contactLine}>
                    <LocationRegular style={{ flexShrink: 0, marginTop: "1px" }} />
                    <span>{h.address}</span>
                  </div>
                )}
                {h.bedCount && (
                  <div className={styles.contactLine}>
                    <span>Beds: {h.bedCount}</span>
                  </div>
                )}
                {h.officialUrl && (
                  <div className={styles.contactLine}>
                    <GlobeRegular style={{ flexShrink: 0 }} />
                    <a href={h.officialUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--tmhl-gold)" }}>
                      Official Website
                    </a>
                  </div>
                )}
                <div className={styles.acceptsRow}>
                  <div className={styles.acceptItem}>
                    {h.acceptsEmergencyDetention
                      ? <CheckmarkCircleRegular className={styles.checkIcon} />
                      : <DismissCircleRegular className={styles.xIcon} />}
                    <span>Ch. 573 ED</span>
                  </div>
                  <div className={styles.acceptItem}>
                    {h.acceptsVoluntary
                      ? <CheckmarkCircleRegular className={styles.checkIcon} />
                      : <DismissCircleRegular className={styles.xIcon} />}
                    <span>Voluntary</span>
                  </div>
                  {h.medicaidAccepted && (
                    <div className={styles.acceptItem}>
                      <CheckmarkCircleRegular className={styles.checkIcon} />
                      <span>Medicaid</span>
                    </div>
                  )}
                </div>
                {h.notes && (
                  <div className={styles.unverifiedNote}>⚠ {h.notes}</div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Accordion collapsible>
        <AccordionItem value="attorney-access-hcpc">
          <AccordionHeader icon={<PersonRegular />}>
            Attorney Access at HCPC: § 574.003(c) Pathway
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                <Body1Strong>Statutory Basis:</Body1Strong> Under Tex. Health & Safety Code
                § 574.003(c), an attorney representing a proposed patient in a Ch. 574 proceeding
                has the right to access the patient and their records. This right is distinct from
                the general HIPAA framework and does not require a patient authorization form.
              </Body1>
              <Body1>
                <Body1Strong>Who to Call at HCPC:</Body1Strong> Do NOT call the nursing station
                or general admissions to assert attorney access rights. Call:
                (1) The patient advocate or patient rights coordinator, or
                (2) The HCPC legal department.
                Have the patient's name and your bar number ready. State clearly that you are
                the patient's attorney in the Ch. 574 proceeding.
              </Body1>
              <Body1>
                <Body1Strong>If Access Is Refused:</Body1Strong> Request the specific legal basis
                for the refusal in writing. Escalate to the HCPC privacy officer. If access is
                still refused, seek an emergency order from Probate Court No. 3. See the{" "}
                <Link to="/attorney/hospital-cites-hipaa">HIPAA & Hospital Access scenario</Link>.
              </Body1>
              <div className={styles.phoneScript}>{`Phone script — asserting HCPC attorney access:

"My name is [your name], bar number [XXX]. I represent [client name] who is
currently a patient at HCPC in connection with a civil commitment proceeding
under Texas Health & Safety Code Ch. 574.

Under § 574.003(c), I have the right to access my client and their records
in connection with this proceeding.

I am requesting:
  1. A confidential attorney-client consultation with my client;
  2. Access to the commitment-related records (application, certificates, orders);
  3. The name and direct line of the facility legal department or patient advocate.

If you are unable to arrange this, please connect me with the HCPC legal department
or patient rights coordinator immediately."`}</div>
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="hcpc-npc-distinction">
          <AccordionHeader icon={<BuildingRegular />}>
            HCPC vs. NPC: Understanding the Difference
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "flex", flexDirection: "column", gap: tokens.spacingVerticalS }}>
              <Body1>
                HCPC (UT Harris County Psychiatric Center) and NPC (NeuroPsychiatric Center)
                are co-located at 2800 S. MacGregor Way but are distinct facilities operated by
                different entities with different clinical functions.
              </Body1>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM }}>
                <div>
                  <Body1Strong>HCPC</Body1Strong>
                  <Body1 as="p">Operated by UTHealth Houston (UT System). Inpatient psychiatric hospital. Primary destination for Ch. 573 emergency detentions and Ch. 574 court-ordered inpatient commitments. Approx. 240 inpatient beds (verify). Accepts Medicare and Medicaid.</Body1>
                </div>
                <div>
                  <Body1Strong>NPC (NeuroPsychiatric Center)</Body1Strong>
                  <Body1 as="p">Operated by The Harris Center (LMHA). Crisis stabilization unit. Shorter-term intervention — not full inpatient hospitalization. 24/7 crisis intake. Alternative to inpatient admission for stabilization. Does not accept Ch. 573 emergency detentions directly.</Body1>
                </div>
              </div>
              <Body1>
                <Body1Strong>Practical Impact:</Body1Strong> When a client is "at HCPC," confirm
                whether they are in HCPC inpatient services (Ch. 574 may be pending) or in the
                NPC crisis unit (typically voluntary or step-down; different legal status). The
                Ch. 574 48-hour and 72-hour deadlines apply to HCPC inpatient detention, not NPC.
              </Body1>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

