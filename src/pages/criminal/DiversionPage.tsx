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
  Tab,
  TabList,
  Title1,
  tokens,
} from "@fluentui/react-components"
import type { TabValue } from "@fluentui/react-components"
import { useState } from "react"
import { Link } from "react-router-dom"
import { DIVERSION_PROGRAMS } from "../../data/criminalMH"

const tabPrograms = ["PTI / Deferred", "MH Court", "CIT Pre-Arrest", "Competency", "Jail Diversion"]

const programByTab: Record<string, typeof DIVERSION_PROGRAMS[0]> = {
  "PTI / Deferred": DIVERSION_PROGRAMS[0],
  "MH Court": DIVERSION_PROGRAMS[1],
  "CIT Pre-Arrest": DIVERSION_PROGRAMS[2],
  "Competency": DIVERSION_PROGRAMS[3],
  "Jail Diversion": DIVERSION_PROGRAMS[4],
}

const ptiSteps = [
  { step: 1, title: "Referral / Application", description: "Defense counsel contacts DA's office PTI coordinator. Some counties require a formal written application; others accept oral referral. Early referral is preferred." },
  { step: 2, title: "Eligibility Review", description: "DA's office reviews criminal history, offense severity, mental health documentation, and willingness to participate. Eligibility criteria vary significantly by county." },
  { step: 3, title: "Agreement Signed", description: "If accepted, the defendant signs a PTI agreement specifying: treatment requirements, duration, reporting obligations, and conditions for dismissal." },
  { step: 4, title: "Supervision Period", description: "Defendant participates in mental health treatment, reports to probation or DA's office, and complies with all conditions. Duration typically 6–24 months." },
  { step: 5, title: "Completion / Dismissal", description: "If the defendant successfully completes the program, the DA moves to dismiss the charges. Some counties use deferred prosecution formally; others handle informally." },
  { step: 6, title: "Failure", description: "If the defendant fails to comply, the DA may reinstate prosecution. The defendant may have waived certain rights in the agreement — review the contract carefully." },
]

export default function DiversionPage() {
  const [selectedTab, setSelectedTab] = useState<TabValue>("PTI / Deferred")
  const program = programByTab[selectedTab as string]

  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>MH Diversion & PTI</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 102.012 CCP | Gov't Code Ch. 125</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Mental Health Diversion & PTI</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Texas criminal mental health diversion encompasses a spectrum of alternatives to conviction, from
        pre-arrest CIT diversion through post-charge specialty courts and formal pretrial intervention.
        Availability is highly county-specific. Dallas County has SET and the Misdemeanor MH Court;
        Harris County has its own specialty court docket; smaller counties may rely entirely on informal
        DA discretion. No statewide right to PTI exists.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Diversion eligibility and program availability change
          frequently. Contact each county's DA's office, public defender, or mental health court coordinator
          to confirm current programs and eligibility before advising clients.
        </MessageBarBody>
      </MessageBar>

      {/* Program tabs */}
      <Subtitle1 style={{ display: "block", marginBottom: 10 }}>Diversion Program Types</Subtitle1>
      <TabList
        selectedValue={selectedTab}
        onTabSelect={(_, data) => setSelectedTab(data.value)}
        style={{ marginBottom: 20 }}
      >
        {tabPrograms.map((tab) => (
          <Tab key={tab} value={tab}>{tab}</Tab>
        ))}
      </TabList>

      {program && (
        <div style={{
          padding: "20px",
          background: tokens.colorNeutralBackground2,
          border: `1px solid ${tokens.colorNeutralStroke2}`,
          borderRadius: 8,
          marginBottom: 32,
          maxWidth: 760,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{program.name}</div>
            <Badge appearance="outline">{program.authority}</Badge>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 14 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: tokens.colorBrandForeground1, marginBottom: 6 }}>
                Eligibility Requirements
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, fontSize: 13 }}>
                {program.eligibility.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: tokens.colorPaletteRedForeground1, marginBottom: 6 }}>
                Exclusions / Disqualifiers
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8, fontSize: 13 }}>
                {program.exclusions.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ marginBottom: 10 }}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Outcome: </span>
            <Body1 style={{ fontSize: 13 }}>{program.outcome}</Body1>
          </div>

          {program.notes && (
            <div style={{
              padding: "10px 14px",
              background: tokens.colorNeutralBackground3,
              borderRadius: 6,
              fontSize: 13,
              color: tokens.colorNeutralForeground2,
              fontStyle: "italic",
            }}>
              {program.notes}
            </div>
          )}
        </div>
      )}

      {/* PTI Step-by-step */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>PTI / Deferred Prosecution — Process</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, maxWidth: 760 }}>
        {ptiSteps.map((s) => (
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
              minWidth: 30,
              height: 30,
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
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
              <Body1 style={{ fontSize: 13 }}>{s.description}</Body1>
            </div>
          </div>
        ))}
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="county-specific">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Dallas & Harris County Programs</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>Dallas County</div>
                <ul style={{ paddingLeft: 18, lineHeight: 1.9, fontSize: 13 }}>
                  <li><strong>SET (Stepped Enhancement Track)</strong> — felony specialty court, pre/post-plea</li>
                  <li><strong>Misdemeanor MH Court</strong> — Art. 17.032 and specialty court track</li>
                  <li><strong>Dallas Deflects</strong> — law enforcement co-responder diversion</li>
                  <li><strong>Crisis Services Project</strong> — jail diversion and assessment</li>
                  <li><strong>FUSE</strong> — high-utilizer diversion and housing</li>
                  <li><strong>MH PR Bond</strong> — bond with treatment conditions</li>
                </ul>
                <Link to="/dallas/diversion" style={{ fontSize: 13, color: tokens.colorBrandForeground1 }}>
                  → Dallas Diversion & Bonds (full page)
                </Link>
              </div>
              <div>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>Harris County</div>
                <ul style={{ paddingLeft: 18, lineHeight: 1.9, fontSize: 13 }}>
                  <li><strong>Harris Center MH liaison</strong> — jail-based assessment and referral</li>
                  <li><strong>Criminal courts MH docket</strong> — varies by judge</li>
                  <li><strong>HCPC psychiatric evaluation</strong> — crisis/assessment</li>
                  <li><strong>CIT officers</strong> — pre-arrest diversion in HPD and constable precincts</li>
                  <li><strong>Pretrial Services MH unit</strong> — assessment and bond conditions</li>
                </ul>
                <Link to="/harris/courts" style={{ fontSize: 13, color: tokens.colorBrandForeground1 }}>
                  → Harris County Courts (full page)
                </Link>
              </div>
            </div>
            <Body1 style={{ display: "block", marginTop: 12, fontSize: 13, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
              All contact and program information is unverified draft. Confirm current status before referring clients.
            </Body1>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="counseladvice">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Advising Clients on Diversion</span>
          </AccordionHeader>
          <AccordionPanel>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Diversion is not a right — it is DA discretion. Advise clients that rejection is possible even if technically eligible.</li>
              <li>Some PTI agreements require waiving speedy trial rights, statute of limitations, and other rights — review carefully before signing.</li>
              <li>Completion records may still appear in background checks in some systems, even if the case is dismissed.</li>
              <li>Specialty court participation is voluntary — the client must affirmatively consent to participate.</li>
              <li>Failure in a diversion program often results in a return to prosecution with a weakened defense position.</li>
              <li>Diversion is not appropriate for all clients — some may prefer to contest the charges rather than agree to conditions.</li>
              <li>Document mental health diagnosis, treatment history, and medication compliance as early as possible — these are the key eligibility factors.</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="civil-compare">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Criminal Diversion vs. Civil Commitment — When Both Apply</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              A defendant may face both criminal charges and civil commitment proceedings simultaneously.
              Coordinating both tracks requires careful strategy:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Civil commitment records may be discoverable in some criminal proceedings — consult confidentiality rules</li>
              <li>Statements made in civil commitment proceedings may have Fifth Amendment implications</li>
              <li>Incompetency found in criminal case does not automatically trigger civil commitment</li>
              <li>If criminal case is dismissed for incompetency, civil commitment may be initiated separately by county attorney</li>
              <li>Counsel in both proceedings should coordinate to avoid inadvertent waiver or disclosure</li>
            </ul>
            <div style={{ marginTop: 10 }}>
              <Link to="/civil" style={{ color: tokens.colorBrandForeground1, fontSize: 13 }}>
                → Civil Commitment (HSC Ch. 574)
              </Link>
            </div>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
