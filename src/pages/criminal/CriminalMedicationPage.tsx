import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Body1,
  MessageBar,
  MessageBarBody,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import { Link } from "react-router-dom"
import { CRIMINAL_MEDICATION_AUTHORITIES } from "../../data/criminalMH"

const contextColors: Record<string, string> = {
  "Medication to Restore Competency": tokens.colorPaletteRedBackground1,
  "Medication During Restoration Commitment": tokens.colorPaletteYellowBackground1,
  "Medication as Condition of Bond/Probation": tokens.colorNeutralBackground2,
  "Medication Affecting NGRI Disposition": tokens.colorPaletteBlueBackground2,
}

const sellFactors = [
  {
    factor: "1 — Important Government Interest",
    description:
      "The government must have an important interest in bringing the defendant to trial. Courts generally find this satisfied for serious crimes, but the interest is diminished if the defendant has already been confined a long time or if the charges are minor.",
  },
  {
    factor: "2 — Medication Significantly Furthers Interest",
    description:
      "The court must find that involuntary medication will significantly restore competency and that side effects will not interfere with the defendant's ability to assist counsel. Expert testimony on likely effectiveness and side effects is required.",
  },
  {
    factor: "3 — Medication is Necessary",
    description:
      "Less intrusive means are inadequate. The court considers whether voluntary compliance, behavioral therapy, or less sedating medication options are available and sufficient.",
  },
  {
    factor: "4 — Medically Appropriate",
    description:
      "The medication is in the patient's medical interest, taking into account the medical consequences of administration and the patient's specific diagnosis and medical history.",
  },
]

export default function CriminalMedicationPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>Criminal Medication</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Sell v. US | Art. 46B.086 CCP</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Involuntary Medication in Criminal Proceedings</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Criminal defendants have a constitutionally protected liberty interest in refusing medication.
        Involuntary medication in a criminal context may arise in four distinct situations: medication
        to restore competency for trial (<em>Sell</em>), medication during restoration commitment (Art. 46B.086),
        medication as a bond or probation condition (Art. 17.49, Art. 42A), and post-NGRI disposition.
        Each has a different standard, procedure, and appellate pathway.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Involuntary medication law involves complex constitutional
          and statutory analysis. This content is an unverified reference outline only — confirm current case law
          and local procedures before professional reliance.
        </MessageBarBody>
      </MessageBar>

      {/* Four contexts */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Four Criminal Medication Contexts</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32, maxWidth: 780 }}>
        {CRIMINAL_MEDICATION_AUTHORITIES.map((auth) => (
          <div
            key={auth.context}
            style={{
              padding: "16px 20px",
              background: contextColors[auth.context] ?? tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{auth.context}</div>
              <Badge appearance="outline" size="small">{auth.authority}</Badge>
            </div>
            <div style={{ marginBottom: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>Standard: </span>
              <Body1 style={{ fontSize: 13 }}>{auth.standard}</Body1>
            </div>
            <div style={{ marginBottom: auth.notes ? 8 : 0 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>Procedure: </span>
              <Body1 style={{ fontSize: 13 }}>{auth.procedure}</Body1>
            </div>
            {auth.notes && (
              <div style={{
                fontSize: 12,
                color: tokens.colorNeutralForeground3,
                fontStyle: "italic",
                padding: "6px 10px",
                background: "rgba(255,255,255,0.4)",
                borderRadius: 4,
              }}>
                {auth.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sell factors */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Sell v. United States — Four-Factor Analysis</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, maxWidth: 760 }}>
        {sellFactors.map((f, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 14,
              padding: "14px 16px",
              background: tokens.colorNeutralBackground1,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{
              minWidth: 32,
              height: 32,
              borderRadius: "50%",
              background: tokens.colorPaletteRedBackground2,
              color: tokens.colorPaletteRedForeground1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 14,
              flexShrink: 0,
              border: `2px solid ${tokens.colorPaletteRedBorder1}`,
            }}>
              {i + 1}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{f.factor}</div>
              <Body1 style={{ fontSize: 13 }}>{f.description}</Body1>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: tokens.colorNeutralBackground3,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        borderRadius: 8,
        padding: "14px 18px",
        marginBottom: 28,
        maxWidth: 760,
        fontSize: 13,
      }}>
        <strong>Important:</strong> <em>Sell</em> applies when the government seeks medication <em>solely</em> to
        restore competency for trial. If the defendant's clinical condition independently justifies medication
        (e.g., danger to self or others at the facility), a different — less demanding — standard applies
        (see <em>Washington v. Harper</em>, 494 U.S. 210 (1990)). The two standards are distinct and counsel must
        identify which the government is relying upon.
      </div>

      <Accordion multiple>
        <AccordionItem value="appeal">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Appellate Rights — Medication Orders</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              A Sell order is immediately appealable as a collateral order under <em>United States v. Cohen</em>
              and Texas appellate practice. Defense counsel should:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Seek a stay of the medication order pending appeal</li>
              <li>File a mandamus petition if the trial court denies a stay</li>
              <li>Challenge each Sell factor independently in the brief</li>
              <li>Challenge the adequacy of the government's expert's methodology</li>
              <li>Consider whether a less intrusive alternative was actually explored</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="restoration-med">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Art. 46B.086 — Medication During Restoration</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Art. 46B.086 CCP authorizes the court to order involuntary medication of a defendant committed
              for restoration. The court may enter such an order if the defendant:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Presents a danger to self or others at the restoration facility</li>
              <li>Is gravely disabled and unable to make a rational decision about medication</li>
              <li>Is not making progress in restoration without medication</li>
            </ul>
            <Body1 style={{ display: "block", marginTop: 10, color: tokens.colorNeutralForeground2 }}>
              The court must hear from at least two physicians and may consider the treating physician's
              recommendation. This is a separate proceeding from a Sell hearing. Defense counsel may appear
              and contest the order. The Art. 46B.086 order is also separately appealable.
            </Body1>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="civil-link">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Relationship to Civil Involuntary Medication (HSC Ch. 574)</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Texas Health & Safety Code Ch. 574 governs involuntary medication orders in the civil commitment
              context. When a criminally committed defendant is transferred to a civil facility, Ch. 574 medication
              procedures may apply concurrently with or instead of Art. 46B criminal procedures. Key distinctions:
            </Body1>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                ["Criminal track (Art. 46B.086)", "Applies during restoration commitment in DSHS criminal facility; court retains criminal jurisdiction"],
                ["Civil track (HSC Ch. 574)", "Applies in civil mental health facility; separate probate/county court proceeding; different standards"],
              ].map(([label, desc]) => (
                <div key={label} style={{ padding: "10px 12px", background: tokens.colorNeutralBackground2, borderRadius: 6 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{label}</div>
                  <Body1 style={{ fontSize: 13 }}>{desc}</Body1>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <Link to="/civil/medication" style={{ color: tokens.colorBrandForeground1, fontSize: 13 }}>
                → Civil Involuntary Medication (HSC Ch. 574)
              </Link>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
