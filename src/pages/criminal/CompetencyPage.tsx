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
import {
  Info24Regular,
} from "@fluentui/react-icons"
import { Link } from "react-router-dom"
import { COMPETENCY_STEPS } from "../../data/criminalMH"

const restorationOptions = [
  {
    type: "Inpatient — DSHS Facility",
    authority: "Art. 46B.073 CCP",
    when: "Charged with felony or Class A/B misdemeanor; violent offense; or outpatient not appropriate",
    duration: "60 days (misdemeanor) / 120 days (felony) initial; extendable",
    placement: "DSHS maximum security or non-maximum facility depending on offense",
    notes: "Waitlists for DSHS restoration beds are common — counsel should monitor placement timing closely.",
  },
  {
    type: "Outpatient Restoration",
    authority: "Art. 46B.072 CCP",
    when: "Non-violent misdemeanor or felony; mental health facility agrees to accept; court finds appropriate",
    duration: "Same statutory limits as inpatient; court may extend",
    placement: "Community mental health center or outpatient facility; may be a bond condition",
    notes: "Less restrictive; preferred when available. County LMHA often coordinates.",
  },
  {
    type: "Jail-Based Restoration",
    authority: "Art. 46B.090 CCP",
    when: "DSHS bed unavailable; offense does not involve violence; local jail has DSHS-contracted program",
    duration: "60 days (misdemeanor) / 120 days (felony); extendable",
    placement: "County jail with DSHS-contracted mental health staff",
    notes: "Controversial setting — raises Eighth Amendment concerns in some cases; not available in all counties.",
  },
]

const defenseChecklist = [
  "Raise competency at the earliest possible stage — do not wait for crisis",
  "Document behavioral observations: inability to assist, disorganized communication, delusional beliefs",
  "Request independent expert if state's expert is unfavorable (Art. 46B.021(e))",
  "Object to jail-based restoration as least-restrictive alternative argument",
  "Monitor DSHS placement waitlist — file motion if unreasonable delay violates due process",
  "Track all 15-day reporting deadlines; request hearing promptly if restored",
  "If not restored, evaluate civil commitment track vs. dismissal (with/without prejudice)",
  "Consider Sell motion if prosecution seeks to medicate for competency only",
  "Review medication orders during restoration — separately appealable",
  "Ensure client understands restoration is not a treatment guarantee",
]

export default function CompetencyPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>Competency</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 46B CCP</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Competency to Stand Trial</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Article 46B of the Texas Code of Criminal Procedure governs competency to stand trial.
        A defendant is incompetent if they do not have <strong>sufficient present ability to consult with counsel
        with a reasonable degree of rational understanding</strong> or do not have a <strong>rational and factual
        understanding of the proceedings</strong>. This is distinct from the insanity defense (Art. 46C), which
        concerns mental state at the time of the offense.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Competency timelines and procedures vary by county.
          Confirm current Art. 46B requirements and local court rules before professional reliance.
        </MessageBarBody>
      </MessageBar>

      {/* Legal standard box */}
      <div style={{
        background: tokens.colorNeutralBackground2,
        border: `1px solid ${tokens.colorNeutralStroke2}`,
        borderRadius: 8,
        padding: "16px 20px",
        marginBottom: 24,
        maxWidth: 760,
      }}>
        <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 15 }}>Legal Standard — Art. 46B.003 CCP</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: tokens.colorBrandForeground1, marginBottom: 4 }}>
              Competent if:
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
              <li>Sufficient ability to consult with counsel with reasonable rational understanding</li>
              <li>Rational and factual understanding of the charges and proceedings</li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: tokens.colorPaletteRedForeground1, marginBottom: 4 }}>
              Incompetent if lacks either:
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
              <li>Ability to consult meaningfully</li>
              <li>Factual/rational understanding of proceedings</li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: 12, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
          Diagnosis alone does not establish incompetency. Courts look at functional capacity, not label.
        </div>
      </div>

      {/* 8-step process */}
      <Subtitle1 style={{ display: "block", marginBottom: 16 }}>Art. 46B Process — Step by Step</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, maxWidth: 760 }}>
        {COMPETENCY_STEPS.map((s) => (
          <div
            key={s.step}
            style={{
              display: "flex",
              gap: 16,
              padding: "14px 16px",
              background: tokens.colorNeutralBackground1,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{
              minWidth: 36,
              height: 36,
              borderRadius: "50%",
              background: tokens.colorBrandBackground,
              color: tokens.colorNeutralForegroundOnBrand,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 15,
              flexShrink: 0,
            }}>
              {s.step}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.title}</div>
                <Badge appearance="outline" size="small">{s.authority}</Badge>
              </div>
              <Body1 style={{ color: tokens.colorNeutralForeground1, fontSize: 14 }}>{s.description}</Body1>
              {s.timeline && (
                <div style={{ marginTop: 6, fontSize: 13, color: tokens.colorBrandForeground1, fontWeight: 500 }}>
                  ⏱ {s.timeline}
                </div>
              )}
              {s.notes && (
                <div style={{
                  marginTop: 8,
                  padding: "6px 10px",
                  background: tokens.colorNeutralBackground3,
                  borderRadius: 4,
                  fontSize: 13,
                  color: tokens.colorNeutralForeground2,
                }}>
                  <Info24Regular style={{ verticalAlign: "middle", marginRight: 4, fontSize: 14 }} />
                  {s.notes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Restoration options */}
      <Subtitle1 style={{ display: "block", marginBottom: 16 }}>Restoration Settings</Subtitle1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginBottom: 32 }}>
        {restorationOptions.map((r) => (
          <div
            key={r.type}
            style={{
              padding: "14px 16px",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{r.type}</div>
            <Badge appearance="outline" size="small" style={{ marginBottom: 8 }}>{r.authority}</Badge>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>When: </span>{r.when}
            </div>
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>Duration: </span>{r.duration}
            </div>
            <div style={{ fontSize: 13, marginBottom: r.notes ? 8 : 0 }}>
              <span style={{ fontWeight: 600 }}>Placement: </span>{r.placement}
            </div>
            {r.notes && (
              <div style={{ fontSize: 12, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
                {r.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="checklist">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Defense Counsel Checklist — Competency Cases</span>
          </AccordionHeader>
          <AccordionPanel>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
              {defenseChecklist.map((item, i) => (
                <li key={i} style={{ marginBottom: 4 }}>
                  <Body1>{item}</Body1>
                </li>
              ))}
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="timeline">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Key Deadlines at a Glance</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 16px", maxWidth: 640 }}>
              {[
                ["30 days", "Expert report due after appointment (Art. 46B.025)"],
                ["20 days", "Competency hearing after report (non-jury)"],
                ["60 days", "Initial inpatient restoration — misdemeanor (Art. 46B.080)"],
                ["120 days", "Initial inpatient restoration — felony (Art. 46B.080)"],
                ["15 days before expiration", "Facility report on restoration status due"],
                ["Varies", "Extension periods if restoration continues"],
              ].map(([deadline, description]) => (
                <>
                  <div style={{ fontFamily: "monospace", fontWeight: 700, color: tokens.colorBrandForeground1, fontSize: 13 }}>
                    {deadline}
                  </div>
                  <Body1 style={{ fontSize: 13 }}>{description}</Body1>
                </>
              ))}
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="sell">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Sell v. United States — Involuntary Medication for Competency</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              When the government seeks to involuntarily medicate a defendant <em>solely</em> to restore
              competency for trial (not for the defendant's own medical interest), the court must conduct a
              Sell hearing and find all four factors:
            </Body1>
            <ol style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>An important government interest exists in trying the defendant</li>
              <li>Involuntary medication will significantly further that interest (likely to restore and not undermine defense)</li>
              <li>Medication is necessary — less intrusive alternatives are inadequate</li>
              <li>Administration is medically appropriate — in the patient's medical interest</li>
            </ol>
            <Body1 style={{ display: "block", marginTop: 10, color: tokens.colorNeutralForeground2 }}>
              See <em>Sell v. United States</em>, 539 U.S. 166 (2003). Texas courts apply the Sell framework.
              A Sell order is separately appealable.
            </Body1>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="civil-link">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>If Restoration Fails — Civil Commitment Track</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              If the defendant is not restored within the statutory period, the court must decide:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li><strong>Dismiss without prejudice</strong> — allows re-filing if defendant is later restored</li>
              <li><strong>Dismiss with prejudice</strong> — if the offense was a misdemeanor and not in public interest to retry</li>
              <li><strong>Civil commitment under HSC Ch. 574</strong> — requires separate proceeding; county attorney files; different court and timelines</li>
              <li><strong>Civil commitment under Art. 46C</strong> — if the unrestored offense involved violence, the court may refer under the NGRI commitment track</li>
            </ul>
            <Body1 style={{ display: "block", marginTop: 8, color: tokens.colorNeutralForeground2 }}>
              Criminal counsel should coordinate with civil commitment counsel when transitioning tracks.
              See <Link to="/civil" style={{ color: tokens.colorBrandForeground1 }}>Civil Commitment</Link> for HSC Ch. 574 procedures.
            </Body1>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
