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
import { BOND_PROVISIONS } from "../../data/criminalMH"

const bondConditionsExamples = [
  "Submit to mental health evaluation",
  "Comply with prescribed medication regimen",
  "Attend outpatient mental health treatment",
  "Participate in a mental health court (if eligible)",
  "Report to community supervision officer or mental health professional",
  "Abstain from alcohol or controlled substances",
  "Submit to random drug or alcohol testing",
  "Reside at a specified treatment or supervised housing facility",
  "No contact with victim (if relevant)",
  "Electronic monitoring (in some cases)",
]

const art1622Steps = [
  {
    step: 1,
    title: "Arrest & Initial Detention",
    description: "Defendant is arrested and brought before a magistrate (Art. 15.17 CCP) for magistration. The magistrate conducts a probable cause determination and sets bond.",
  },
  {
    step: 2,
    title: "MH/IDD Inquiry — 72 Hours",
    authority: "Art. 16.22 CCP",
    description:
      "Within 72 hours of arrest, if the magistrate has reason to believe the defendant has a mental illness or intellectual disability, the magistrate must collect information and report to the court. This may include arrest records, prior mental health history, and any available evaluations.",
    deadline: "72 hours",
  },
  {
    step: 3,
    title: "Report to Court",
    authority: "Art. 16.22 CCP",
    description:
      "The magistrate submits the report to the court. The court may then order a formal mental health assessment and may consider the information in setting bond conditions.",
  },
  {
    step: 4,
    title: "MH Assessment",
    description:
      "The court may order a mental health assessment by LMHA/county mental health authority. Assessment determines current mental status, treatment needs, and appropriate bond conditions or diversion options.",
  },
  {
    step: 5,
    title: "Bond with MH Conditions",
    authority: "Art. 17.49 CCP",
    description:
      "Court sets bond with mental health conditions tailored to defendant's needs and risk level. Conditions may include treatment participation, medication compliance, and supervision.",
  },
]

export default function CriminalBondsPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>Mental Health Bonds</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 17.032 | Art. 16.22 | Art. 17.49 CCP</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Mental Health Bonds & Pretrial Release</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Texas law provides specific bond provisions for defendants with mental illness.
        Article 17.032 creates a presumption of personal bond for qualifying defendants;
        Article 16.22 mandates magistrate inquiry within 72 hours of arrest; and
        Article 17.49 authorizes mental health conditions on bond. These tools allow defense
        counsel to seek release while connecting clients to treatment as an alternative to pretrial detention.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Bond procedures and local mental health resources vary by county.
          Confirm current Art. 17.032 and Art. 16.22 requirements with local criminal defense resources.
        </MessageBarBody>
      </MessageBar>

      {/* Bond provisions */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Key Bond Provisions</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32, maxWidth: 760 }}>
        {BOND_PROVISIONS.map((bp) => (
          <div
            key={bp.provision}
            style={{
              padding: "16px 18px",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{bp.provision}</div>
              <Badge appearance="outline">{bp.authority}</Badge>
            </div>
            <Body1 style={{ color: tokens.colorNeutralForeground1 }}>{bp.description}</Body1>
            {bp.timeline && (
              <div style={{ marginTop: 8, fontSize: 13, color: tokens.colorBrandForeground1, fontWeight: 600 }}>
                ⏱ {bp.timeline}
              </div>
            )}
            {bp.notes && (
              <div style={{
                marginTop: 10,
                padding: "8px 12px",
                background: tokens.colorNeutralBackground3,
                borderRadius: 6,
                fontSize: 13,
                color: tokens.colorNeutralForeground2,
                fontStyle: "italic",
              }}>
                {bp.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Art. 16.22 flow */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Art. 16.22 Magistrate Inquiry Process</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, maxWidth: 760 }}>
        {art1622Steps.map((s) => (
          <div
            key={s.step}
            style={{
              display: "flex",
              gap: 14,
              padding: "12px 16px",
              background: tokens.colorNeutralBackground1,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{
              minWidth: 32,
              height: 32,
              borderRadius: "50%",
              background: tokens.colorBrandBackground,
              color: tokens.colorNeutralForegroundOnBrand,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 14,
              flexShrink: 0,
            }}>
              {s.step}
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                <div style={{ fontWeight: 600 }}>{s.title}</div>
                {s.authority && <Badge appearance="outline" size="small">{s.authority}</Badge>}
                {s.deadline && (
                  <Badge color="important" appearance="tint" size="small">⏱ {s.deadline}</Badge>
                )}
              </div>
              <Body1 style={{ fontSize: 13 }}>{s.description}</Body1>
            </div>
          </div>
        ))}
      </div>

      {/* Bond conditions */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Common Mental Health Bond Conditions</Subtitle1>
      <div style={{ marginBottom: 28, maxWidth: 760 }}>
        <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 10 }}>
          Under Art. 17.49 CCP, the court may impose any of the following as conditions of bond when the defendant
          has a mental illness or intellectual disability. Conditions must be reasonably related to the offense or
          public safety, and the court must consider the least restrictive option:
        </Body1>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 8 }}>
          {bondConditionsExamples.map((cond, i) => (
            <div
              key={i}
              style={{
                padding: "8px 12px",
                background: tokens.colorNeutralBackground2,
                borderRadius: 6,
                fontSize: 13,
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
              }}
            >
              <span style={{ color: tokens.colorBrandForeground1, fontWeight: 700 }}>→</span>
              {cond}
            </div>
          ))}
        </div>
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="art17032">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Art. 17.032 — Personal Bond Presumption: What It Means</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Art. 17.032 CCP creates a presumption that a defendant who is <strong>currently receiving mental
              health services</strong> or has been <strong>determined to have a mental illness</strong> must be
              released on personal bond (without monetary condition), subject to limited exceptions:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Defendant is charged with an offense involving violence</li>
              <li>Court finds defendant is a danger to self or others</li>
              <li>Court finds good cause to deny personal bond</li>
            </ul>
            <Body1 style={{ display: "block", marginTop: 10, color: tokens.colorNeutralForeground2 }}>
              The presumption applies to Class B misdemeanor charges and higher. Defense counsel should
              present documentation of current mental health treatment, prior diagnosis, or pending competency
              evaluation at the bond hearing.
            </Body1>
            <div style={{
              marginTop: 12,
              padding: "10px 14px",
              background: tokens.colorNeutralBackground3,
              borderRadius: 6,
              fontSize: 13,
              fontStyle: "italic",
            }}>
              Practical note: Judges vary in how strictly they apply this presumption. Document current treatment
              status, medication compliance, and any community supervision plan to strengthen the motion.
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="hearing-script">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Bond Hearing — Argument Framework</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ fontFamily: "monospace", fontSize: 13, background: tokens.colorNeutralBackground3, padding: 14, borderRadius: 6, whiteSpace: "pre-wrap", maxWidth: 680 }}>
{`"Your Honor, the defendant is currently [receiving mental health
services / has a documented diagnosis of ___]. Under Art. 17.032
CCP, there is a presumption that this defendant should be released
on personal bond. We ask the court to honor that presumption.

[If bond conditions are appropriate:]
In the alternative, we propose release on personal bond conditioned
on [mental health treatment / outpatient program / medication
compliance], coordinated through [county LMHA / treating provider].
Detention will not resolve the underlying mental health needs;
treatment will.

We have [documentation / prior evaluation / treatment letter] to
support this request and can provide it now or at a brief hearing."`}
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="county-resources">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>County-Specific MH Bond Resources</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Dallas County</div>
                <ul style={{ paddingLeft: 18, lineHeight: 1.8, fontSize: 13 }}>
                  <li>Mental Health PR Bond program through Dallas County Pretrial Services</li>
                  <li>Metrocare crisis and outpatient referrals</li>
                  <li>Misdemeanor MH Court as bond condition alternative</li>
                  <li>CIT officers and Dallas Deflects pre-arrest diversion</li>
                </ul>
                <Link to="/dallas/diversion" style={{ fontSize: 13, color: tokens.colorBrandForeground1 }}>
                  → Dallas Diversion & Bonds
                </Link>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>Harris County</div>
                <ul style={{ paddingLeft: 18, lineHeight: 1.8, fontSize: 13 }}>
                  <li>Harris Center for MH and IDD — LMHA pretrial services</li>
                  <li>Harris County Pretrial Services MH assessment unit</li>
                  <li>Criminal courts with mental health docket — Judge varies</li>
                  <li>HCPC psychiatric evaluation referrals</li>
                </ul>
                <Link to="/harris/courts" style={{ fontSize: 13, color: tokens.colorBrandForeground1 }}>
                  → Harris County Courts
                </Link>
              </div>
            </div>
            <Body1 style={{ display: "block", marginTop: 12, fontSize: 13, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
              Contact information for county programs is unverified draft. Confirm current contacts
              before calling or referring clients.
            </Body1>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
