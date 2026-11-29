import React from "react"
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Badge,
  Body1,
  Input,
  MessageBar,
  MessageBarBody,
  Subtitle1,
  Title1,
  tokens,
} from "@fluentui/react-components"
import { Search24Regular } from "@fluentui/react-icons"
import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { TARRANT_CONTACTS, TARRANT_STATUS_NOTE } from "../../data/tarrant"

const keyFacts = [
  { label: "County Seat", value: "Fort Worth" },
  { label: "LMHA", value: "MHMR of Tarrant County" },
  { label: "Public Hospital", value: "JPS Health Network" },
  { label: "Mental Health Courts", value: "Tarrant County Probate Courts 1 & 2 (assignment unverified)" },
  { label: "DSHS Restoration Facility", value: "Rusk State Hospital (placement varies; confirm with DSHS)" },
  { label: "CIT Program", value: "Fort Worth PD CIT (unverified — confirm with FWPD)" },
  { label: "Profile Status", value: "Priority Stub — all data unverified draft" },
]

const comparisons = [
  {
    aspect: "LMHA",
    dallas: "Metrocare Services (NorthSTAR behavioral health)",
    harris: "Harris Center for Mental Health and IDD",
    tarrant: "MHMR of Tarrant County (unverified)",
  },
  {
    aspect: "Public Hospital",
    dallas: "Parkland Memorial Hospital / Metrocare crisis",
    harris: "Harris County Psychiatric Center (HCPC) / UTHealth",
    tarrant: "JPS Health Network (unverified)",
  },
  {
    aspect: "Mental Health Court",
    dallas: "Probate Courts 1 & 2 + SET (felony) + Misdemeanor MH",
    harris: "Probate Court No. 3 Mental Health Division",
    tarrant: "Probate Courts — specific assignment unverified",
  },
  {
    aspect: "Criminal MH",
    dallas: "SET program (felony), Misdemeanor MH Court",
    harris: "Criminal courts with MH docket; County Attorney prosecutes civil",
    tarrant: "Confirm with Tarrant County DA and criminal courts clerk",
  },
]

export default function TarrantPage() {
  const [search, setSearch] = useState("")

  const filteredContacts = useMemo(() =>
    TARRANT_CONTACTS.filter((c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.purpose.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  )

  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/statewide" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Statewide Texas</Link>
        {" › "}
        <span>Tarrant County</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="brand" appearance="filled">Tarrant County</Badge>
        <Badge color="important" appearance="tint">Priority Stub</Badge>
        <Badge color="warning" appearance="tint">DRAFT — Verify All Data</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Tarrant County Mental Health Law</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Tarrant County (Fort Worth) is the third-most populous county in Texas and a major center for mental
        health law practice in North Texas. This is a <strong>Priority Stub</strong> profile — it contains
        general reference information compiled from public sources, but <strong>nothing has been independently
        verified</strong> with Tarrant County officials. All contacts, court assignments, and procedures must
        be confirmed before professional reliance.
      </Body1>

      {/* Critical warning */}
      <div style={{
        background: tokens.colorPaletteRedBackground1,
        border: `2px solid ${tokens.colorPaletteRedBorder1}`,
        borderRadius: 8,
        padding: "14px 18px",
        marginBottom: 20,
        maxWidth: 760,
      }}>
        <div style={{ fontWeight: 700, color: tokens.colorPaletteRedForeground1, marginBottom: 8 }}>
          ⚠ Priority Stub — All Data Unverified Draft
        </div>
        <Body1 style={{ fontSize: 13, whiteSpace: "pre-line" }}>{TARRANT_STATUS_NOTE}</Body1>
      </div>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>Official sources to verify:</strong>{" "}
          <a href="https://www.mhmrtc.org" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>mhmrtc.org</a>
          {" | "}
          <a href="https://www.jpshealthnet.org" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>jpshealthnet.org</a>
          {" | "}
          <a href="https://www.txcourts.gov" target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>txcourts.gov</a>
          {" | "}
          Tarrant County District Clerk at (817) 884-1240 (unverified)
        </MessageBarBody>
      </MessageBar>

      {/* Key facts */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>Tarrant County Key Facts</Subtitle1>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 16px", maxWidth: 680, marginBottom: 28 }}>
        {keyFacts.map(({ label, value }) => (
          <React.Fragment key={label}>
            <div style={{ fontWeight: 600, fontSize: 13, color: tokens.colorNeutralForeground2, whiteSpace: "nowrap" }}>
              {label}
            </div>
            <div style={{ fontSize: 13, color: tokens.colorNeutralForeground1 }}>
              {value}
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Contacts */}
      <Subtitle1 style={{ display: "block", marginBottom: 10 }}>
        Tarrant County Contacts
        <Badge appearance="tint" color="warning" size="small" style={{ marginLeft: 10 }}>All Unverified Draft</Badge>
      </Subtitle1>
      <div style={{ marginBottom: 8, maxWidth: 400 }}>
        <Input
          contentBefore={<Search24Regular style={{ fontSize: 16 }} />}
          placeholder="Search by name or purpose"
          value={search}
          onChange={(_, d) => setSearch(d.value)}
          style={{ width: "100%" }}
        />
      </div>
      <div style={{ fontSize: 13, color: tokens.colorNeutralForeground3, marginBottom: 14 }}>
        Showing {filteredContacts.length} of {TARRANT_CONTACTS.length} contacts
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 12, marginBottom: 36 }}>
        {filteredContacts.map((contact) => (
          <div
            key={contact.name}
            style={{
              padding: "14px 16px",
              background: tokens.colorPaletteYellowBackground1,
              border: `1px solid ${tokens.colorPaletteYellowBorder1}`,
              borderRadius: 8,
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{contact.name}</div>
            {contact.department && (
              <div style={{ fontSize: 12, color: tokens.colorNeutralForeground3, marginBottom: 4 }}>
                {contact.department}
              </div>
            )}
            <Body1 style={{ fontSize: 13, display: "block", marginBottom: 8, color: tokens.colorNeutralForeground1 }}>
              {contact.purpose}
            </Body1>
            {contact.address && (
              <div style={{ fontSize: 12, color: tokens.colorNeutralForeground2, marginBottom: 2 }}>
                📍 {contact.address}
              </div>
            )}
            {contact.phone && (
              <div style={{ fontSize: 12, color: tokens.colorNeutralForeground2, marginBottom: 2 }}>
                📞 {contact.phone}
              </div>
            )}
            {contact.website && (
              <div style={{ fontSize: 12, marginBottom: 6 }}>
                <a href={contact.website} target="_blank" rel="noopener noreferrer" style={{ color: tokens.colorBrandForeground1 }}>
                  {contact.website}
                </a>
              </div>
            )}
            {contact.notes && (
              <div style={{
                fontSize: 11,
                color: tokens.colorNeutralForeground3,
                fontStyle: "italic",
                marginTop: 6,
                padding: "5px 8px",
                background: "rgba(255,255,255,0.4)",
                borderRadius: 4,
              }}>
                {contact.notes}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Dallas / Harris comparison */}
      <Subtitle1 style={{ display: "block", marginBottom: 12 }}>DFW Metro Comparison — Tarrant, Dallas, Harris</Subtitle1>
      <Body1 style={{ color: tokens.colorNeutralForeground3, display: "block", marginBottom: 10, fontSize: 13, fontStyle: "italic" }}>
        Tarrant County data is unverified draft. Dallas and Harris data is from verified TMHL profiles.
      </Body1>
      <div style={{ overflowX: "auto", marginBottom: 36 }}>
        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 600, fontSize: 13 }}>
          <thead>
            <tr style={{ background: tokens.colorNeutralBackground3 }}>
              <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700 }}>Aspect</th>
              <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700 }}>
                Dallas County <Badge appearance="tint" color="success" size="small">Verified</Badge>
              </th>
              <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700 }}>
                Harris County <Badge appearance="tint" color="success" size="small">Verified</Badge>
              </th>
              <th style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700 }}>
                Tarrant County <Badge appearance="tint" color="important" size="small">Draft</Badge>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row, i) => (
              <tr key={row.aspect} style={{ background: i % 2 === 0 ? tokens.colorNeutralBackground1 : tokens.colorNeutralBackground2 }}>
                <td style={{ padding: "8px 12px", fontWeight: 600 }}>{row.aspect}</td>
                <td style={{ padding: "8px 12px" }}>{row.dallas}</td>
                <td style={{ padding: "8px 12px" }}>{row.harris}</td>
                <td style={{ padding: "8px 12px", fontStyle: "italic", color: tokens.colorNeutralForeground3 }}>{row.tarrant}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="verify">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>How to Verify Tarrant County Information</span>
          </AccordionHeader>
          <AccordionPanel>
            <ol style={{ paddingLeft: 20, lineHeight: 1.9 }}>
              <li><strong>Probate Courts:</strong> Call Tarrant County District Clerk at the number on the official Tarrant County website (tarrantcounty.com) to confirm which Probate Court handles mental health applications and the current clerk's contact.</li>
              <li><strong>MHMR of Tarrant County:</strong> Visit mhmrtc.org and call the main number to confirm crisis line, intake process, and referral procedures for emergency detentions and competency assessments.</li>
              <li><strong>JPS Health Network:</strong> Visit jpshealthnet.org to confirm psychiatric emergency intake location, hours, and Ch. 573 ED acceptance policy.</li>
              <li><strong>DA's Office:</strong> Contact the Tarrant County DA at the official Tarrant County website to confirm mental health division contact and criminal MH diversion availability.</li>
              <li><strong>Local Bar:</strong> The Tarrant County Bar Association and local criminal defense bar can provide current local practice guidance.</li>
            </ol>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="civil574">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Ch. 574 Civil Commitment in Tarrant County</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Mental health applications under HSC Ch. 574 in Tarrant County are filed with the Probate Courts.
              General statewide procedures apply — see the{" "}
              <Link to="/civil" style={{ color: tokens.colorBrandForeground1 }}>Civil Commitment</Link> module
              for the full statutory process. Tarrant County-specific variations:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Confirm which Probate Court is currently assigned mental health jurisdiction — this varies and must be verified with the district clerk</li>
              <li>MHMR of Tarrant County serves as the LMHA for emergency detention coordination and application assistance</li>
              <li>JPS Health Network is the primary facility for initial emergency detention under Ch. 573</li>
              <li>Court-appointed attorney practices and hearing schedules — confirm with the clerk</li>
            </ul>
            <Body1 style={{ display: "block", marginTop: 10, fontSize: 13, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
              All above is unverified draft — confirm with Tarrant County Probate Court clerk.
            </Body1>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="criminal-tarrant">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Criminal MH in Tarrant County</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Criminal mental health cases in Tarrant County are handled in the criminal courts.
              General statewide procedures under Art. 46B, 46C, and 17.032 CCP apply — see the{" "}
              <Link to="/criminal" style={{ color: tokens.colorBrandForeground1 }}>Criminal MH</Link> module.
              Tarrant County-specific:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Confirm whether Tarrant County has a dedicated mental health criminal court or docket — assignment varies by judge</li>
              <li>MHMR of Tarrant County provides Art. 16.22 assessments and competency evaluation referrals</li>
              <li>Fort Worth PD CIT program handles pre-arrest mental health response — confirm current protocols with FWPD</li>
              <li>Confirm Tarrant County public defender mental health unit availability</li>
              <li>DSHS restoration bed assignment: Rusk, Vernon, or other state hospital — varies; DSHS coordinates placement</li>
            </ul>
            <Body1 style={{ display: "block", marginTop: 10, fontSize: 13, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
              All above is unverified draft — confirm with Tarrant County criminal courts clerk and local defense counsel.
            </Body1>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
