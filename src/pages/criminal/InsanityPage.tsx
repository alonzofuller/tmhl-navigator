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
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Title1,
  tokens,
} from "@fluentui/react-components"
import { Link } from "react-router-dom"
import { INSANITY_ELEMENTS, NGRI_DISPOSITIONS } from "../../data/criminalMH"

const procedureSteps = [
  {
    step: 1,
    title: "Notice of Insanity Defense",
    authority: "Art. 46C.051 CCP",
    description:
      "A defendant who intends to raise the insanity defense must give notice to the court and the state not later than the 20th day before the trial date, or the court may grant a continuance.",
    notes: "Failure to give timely notice may result in exclusion of expert testimony — file early.",
  },
  {
    step: 2,
    title: "Appointment of Experts",
    authority: "Art. 46C.101–.105 CCP",
    description:
      "The court appoints one or more disinterested experts to examine the defendant on the insanity issue. Each party may also retain its own expert. The appointed expert's report is provided to both parties.",
    notes: "Defense should retain its own expert independently and not rely solely on the court-appointed expert.",
  },
  {
    step: 3,
    title: "Expert Examination",
    authority: "Art. 46C.102 CCP",
    description:
      "The expert examines the defendant and prepares a written report addressing: (1) the defendant's mental condition at the time of the offense; (2) whether the defendant knew the conduct was wrong; and (3) relevant medical and psychiatric history.",
  },
  {
    step: 4,
    title: "Trial — Insanity Issue",
    authority: "Art. 46C.153 CCP; Penal Code § 8.01",
    description:
      "The insanity defense is submitted to the jury (or judge in bench trial). The defendant must prove insanity by a preponderance of the evidence. The jury is instructed on the legal standard and the available verdicts.",
    notes: "Texas uses a cognitive-only test: the defendant must not have known the conduct was wrong. No volitional (irresistible impulse) prong.",
  },
  {
    step: 5,
    title: "Verdict Options",
    authority: "Art. 46C.153 CCP",
    description:
      "If insanity is raised: (1) Guilty — insanity rejected; (2) Not Guilty by Reason of Insanity (NGRI) — insanity proven; (3) Not Guilty — if other grounds exist.",
    notes: "Texas does not have a 'Guilty but Mentally Ill' verdict.",
  },
  {
    step: 6,
    title: "Post-NGRI Disposition Hearing",
    authority: "Art. 46C.201–.261 CCP",
    description:
      "After an NGRI verdict, the court must hold a disposition hearing. The state may present evidence of dangerousness. The court orders commitment to a DSHS facility, outpatient treatment, or unconditional release based on the defendant's current mental status and risk level.",
    notes: "The defendant is NOT automatically released on a NGRI verdict — a disposition hearing is required.",
  },
]

export default function InsanityPage() {
  return (
    <div style={{ padding: "24px", maxWidth: 1000, margin: "0 auto" }}>
      <div style={{ marginBottom: 8, fontSize: 13, color: tokens.colorNeutralForeground3 }}>
        <Link to="/" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Dashboard</Link>
        {" › "}
        <Link to="/criminal" style={{ color: tokens.colorNeutralForeground3, textDecoration: "none" }}>Criminal MH</Link>
        {" › "}
        <span>Insanity Defense & NGRI</span>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <Badge color="danger" appearance="filled">Criminal</Badge>
        <Badge color="important" appearance="tint">Art. 46C CCP | Penal Code § 8.01</Badge>
        <Badge color="warning" appearance="tint">DRAFT</Badge>
      </div>

      <Title1 style={{ display: "block", marginBottom: 8 }}>Insanity Defense & NGRI</Title1>
      <Body1 style={{ color: tokens.colorNeutralForeground2, display: "block", marginBottom: 16, maxWidth: 760 }}>
        Article 46C of the Texas Code of Criminal Procedure and Penal Code § 8.01 govern the insanity defense.
        A Not Guilty by Reason of Insanity (NGRI) verdict is an acquittal on the merits — it does not result in
        a conviction — but it triggers a mandatory disposition hearing and typically results in civil commitment
        to a DSHS facility for a period up to the maximum sentence for the offense.
      </Body1>

      <MessageBar intent="warning" style={{ marginBottom: 24, maxWidth: 760 }}>
        <MessageBarBody>
          <strong>DRAFT — Verification Required.</strong> Insanity defense law involves complex case law beyond the
          statutory text. Consult current Texas criminal defense resources and qualified expert witnesses before
          professional reliance.
        </MessageBarBody>
      </MessageBar>

      {/* Legal elements */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Elements of the Insanity Defense</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32, maxWidth: 760 }}>
        {INSANITY_ELEMENTS.map((el) => (
          <div
            key={el.element}
            style={{
              padding: "14px 18px",
              background: tokens.colorNeutralBackground2,
              border: `1px solid ${tokens.colorNeutralStroke2}`,
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6, marginBottom: 6 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{el.element}</div>
              {el.authority && <Badge appearance="outline" size="small">{el.authority}</Badge>}
            </div>
            <Body1 style={{ color: tokens.colorNeutralForeground1 }}>{el.description}</Body1>
          </div>
        ))}
      </div>

      {/* Key exclusion */}
      <div style={{
        background: tokens.colorPaletteRedBackground1,
        border: `1px solid ${tokens.colorPaletteRedBorder1}`,
        borderRadius: 8,
        padding: "14px 18px",
        marginBottom: 28,
        maxWidth: 760,
      }}>
        <div style={{ fontWeight: 700, color: tokens.colorPaletteRedForeground1, marginBottom: 6 }}>
          Statutory Exclusions — Penal Code § 8.01(b)
        </div>
        <Body1>
          The following do NOT qualify as mental disease or defect for purposes of the insanity defense:
        </Body1>
        <ul style={{ paddingLeft: 20, marginTop: 8, lineHeight: 1.8 }}>
          <li>Antisocial personality disorder</li>
          <li>Voluntary intoxication (alcohol or drugs)</li>
          <li>Personality disorders not constituting a severe mental disease</li>
        </ul>
        <Body1 style={{ color: tokens.colorNeutralForeground2, fontSize: 13, marginTop: 8, display: "block" }}>
          Note: Involuntary intoxication may be a separate defense (Penal Code § 8.04). Intellectual disability
          and developmental disorders may qualify depending on severity and presentation — requires expert evaluation.
        </Body1>
      </div>

      {/* Procedure steps */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Insanity Defense Procedure</Subtitle1>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32, maxWidth: 760 }}>
        {procedureSteps.map((s) => (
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
              {s.step}
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{s.title}</div>
                <Badge appearance="outline" size="small">{s.authority}</Badge>
              </div>
              <Body1 style={{ fontSize: 13 }}>{s.description}</Body1>
              {s.notes && (
                <div style={{ marginTop: 6, fontSize: 12, color: tokens.colorNeutralForeground3, fontStyle: "italic" }}>
                  {s.notes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* NGRI Dispositions */}
      <Subtitle1 style={{ display: "block", marginBottom: 14 }}>Post-NGRI Dispositions</Subtitle1>
      <div style={{ overflowX: "auto", marginBottom: 32 }}>
        <Table style={{ minWidth: 600 }}>
          <TableHeader>
            <TableRow>
              <TableHeaderCell style={{ fontWeight: 700 }}>Disposition</TableHeaderCell>
              <TableHeaderCell style={{ fontWeight: 700 }}>Trigger</TableHeaderCell>
              <TableHeaderCell style={{ fontWeight: 700 }}>Duration</TableHeaderCell>
              <TableHeaderCell style={{ fontWeight: 700 }}>Authority</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {NGRI_DISPOSITIONS.map((d) => (
              <TableRow key={d.disposition}>
                <TableCell><strong>{d.disposition}</strong></TableCell>
                <TableCell>{d.trigger}</TableCell>
                <TableCell>{d.duration}</TableCell>
                <TableCell><Badge appearance="outline" size="small">{d.authority}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Accordions */}
      <Accordion multiple>
        <AccordionItem value="compare">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Competency vs. Insanity — Side-by-Side</span>
          </AccordionHeader>
          <AccordionPanel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 700 }}>
              {[
                ["Question", "Present ability to participate in proceedings", "Mental state at time of offense"],
                ["Statute", "Art. 46B CCP", "Art. 46C CCP; Penal Code § 8.01"],
                ["Timing", "Raised at any time during proceedings", "Must give 20-day notice before trial"],
                ["Burden", "Defendant — preponderance", "Defendant — preponderance"],
                ["Outcome if found", "Restoration order; proceedings suspended", "NGRI acquittal + disposition hearing"],
                ["Expert", "Court-appointed (may be sole)", "Court-appointed + independent experts common"],
                ["Reversible?", "Yes — restored defendant returns to trial", "No — NGRI is a final verdict"],
              ].map(([label, comp, ins]) => (
                <>
                  <div key={`${label}-comp`} style={{ padding: "8px 10px", background: tokens.colorNeutralBackground2, borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: tokens.colorNeutralForeground3, textTransform: "uppercase", marginBottom: 4 }}>{label} — Competency</div>
                    <Body1 style={{ fontSize: 13 }}>{comp}</Body1>
                  </div>
                  <div key={`${label}-ins`} style={{ padding: "8px 10px", background: tokens.colorPaletteRedBackground1, borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: tokens.colorPaletteRedForeground1, textTransform: "uppercase", marginBottom: 4 }}>{label} — Insanity</div>
                    <Body1 style={{ fontSize: 13 }}>{ins}</Body1>
                  </div>
                </>
              ))}
            </div>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="periodic-review">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Periodic Review After NGRI Commitment</span>
          </AccordionHeader>
          <AccordionPanel>
            <Body1 style={{ display: "block", marginBottom: 10 }}>
              Art. 46C.261 CCP requires the court to review NGRI commitment annually. At each review:
            </Body1>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>DSHS facility submits a report on the defendant's current mental status</li>
              <li>Court may order continued inpatient commitment, transfer to outpatient, or conditional release</li>
              <li>Defendant may petition for release; court may hold hearing</li>
              <li>If total time equals the maximum sentence, defendant must be released (Art. 46C.263)</li>
              <li>Court retains jurisdiction for the entire commitment period</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem value="ethics">
          <AccordionHeader>
            <span style={{ fontWeight: 600 }}>Defense Counsel Considerations</span>
          </AccordionHeader>
          <AccordionPanel>
            <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
              <li>Insanity is an affirmative defense — the defendant must assert it. Counsel cannot raise it over client's objection without ethical conflict.</li>
              <li>A NGRI result means acquittal but almost always commitment — counsel must fully advise the client of post-verdict consequences before electing the defense.</li>
              <li>Some clients prefer a conviction (with definite sentence) over NGRI (with potentially indefinite DSHS commitment up to max sentence).</li>
              <li>Retain independent forensic psychiatric expert early — do not rely on court-appointed expert alone.</li>
              <li>Review the full criminal and psychiatric history before the expert examines the client.</li>
              <li>Consider whether voluntary intoxication or personality disorder issues will undercut the defense at trial.</li>
            </ul>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
