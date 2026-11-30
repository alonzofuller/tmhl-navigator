import { Badge, Dropdown, Input, Label, MessageBar, MessageBarBody, Option, Text, makeStyles, tokens } from "@fluentui/react-components"
import { useMemo, useState } from "react"

// Statutory deadline timelines. DRAFT: every rule below must be verified by a qualified Texas attorney
// against the current statute before relying on it. Holidays are not calculated.

type Unit = "hours" | "days"
interface Rule {
  label: string
  offset?: number
  unit?: Unit
  /** "max" = latest allowed time; "note" = no computed time */
  kind: "max" | "note"
  authority: string
  detail: string
  weekendRollover?: boolean
}
interface Pathway {
  id: string
  title: string
  code: string
  startLabel: string
  rules: Rule[]
}

const PATHWAYS: Pathway[] = [
  {
    id: "ed",
    title: "Emergency detention",
    code: "Tex. Health & Safety Code ch. 573",
    startLabel: "Time the person was apprehended or presented to the facility",
    rules: [
      { label: "Physician examination", offset: 12, unit: "hours", kind: "max", authority: "HSC § 573.021(c)", detail: "A physician must examine the person as soon as possible, within 12 hours." },
      { label: "Release unless a protective custody order is obtained", offset: 48, unit: "hours", kind: "max", authority: "HSC § 573.021(b)", detail: "The person must be released after 48 hours unless an order of protective custody is obtained. If the 48 hours end on a weekend, a legal holiday or before 4 p.m. on the next business day, the person may be held until 4 p.m. on the next business day.", weekendRollover: true },
    ],
  },
  {
    id: "opc",
    title: "Protective custody and probable cause hearing",
    code: "Tex. Health & Safety Code ch. 574, subch. B",
    startLabel: "Time the person was detained under the order of protective custody",
    rules: [
      { label: "Probable cause hearing", offset: 72, unit: "hours", kind: "max", authority: "HSC § 574.025(b)", detail: "The hearing must be held within 72 hours. If the period ends on a weekend or legal holiday, it is held by the end of the next business day. It may be postponed up to 24 hours for extenuating weather or a disaster.", weekendRollover: true },
    ],
  },
  {
    id: "cos",
    title: "Court-ordered mental health services",
    code: "Tex. Health & Safety Code ch. 574, subch. A, C, D",
    startLabel: "Date the application for court-ordered services was filed",
    rules: [
      { label: "Attorney appointed", offset: 24, unit: "hours", kind: "max", authority: "HSC § 574.003(a)", detail: "The judge must appoint an attorney within 24 hours after the application is filed if the proposed patient does not have one." },
      { label: "Hearing held", offset: 14, unit: "days", kind: "max", authority: "HSC § 574.005(b)", detail: "The hearing must be held within 14 days after the application is filed." },
      { label: "Latest date if the hearing is continued", offset: 30, unit: "days", kind: "max", authority: "HSC § 574.005(c)", detail: "A continuance may not extend the hearing past 30 days after the original application was filed." },
      { label: "Certificates of medical examination", kind: "note", authority: "HSC §§ 574.009, 574.011", detail: "The hearing cannot be held unless at least two certificates of medical examination are on file. Confirm the examinations meet the timing rules of the statute." },
      { label: "Length of order", kind: "note", authority: "HSC §§ 574.034, 574.035", detail: "Temporary services may not exceed 90 days. Extended services may not exceed 12 months." },
      { label: "Appeal", kind: "note", authority: "HSC § 574.070", detail: "A notice of appeal must be filed within 10 days after the order is signed." },
    ],
  },
  {
    id: "vol",
    title: "Voluntary patient requests discharge",
    code: "Tex. Health & Safety Code ch. 572",
    startLabel: "Time the patient asked to be discharged",
    rules: [
      { label: "Discharge", offset: 4, unit: "hours", kind: "max", authority: "HSC § 572.004(c)", detail: "The facility must discharge the patient within 4 hours after the request, unless the physician believes the patient meets the criteria for court-ordered services or emergency detention." },
      { label: "If the physician believes criteria are met", kind: "note", authority: "HSC § 572.004(d)", detail: "Check § 572.004(d) for the exact time limit to examine the patient and file an application." },
    ],
  },
  {
    id: "comp",
    title: "Competency to stand trial",
    code: "Tex. Code Crim. Proc. ch. 46B",
    startLabel: "Date the court ordered the competency examination",
    rules: [
      { label: "Expert's report due", offset: 30, unit: "days", kind: "max", authority: "CCP art. 46B.026(a)", detail: "The expert must submit the report within 30 days after the examination order." },
      { label: "Restoration period: misdemeanor", kind: "note", authority: "CCP art. 46B.073(b)", detail: "Initial restoration commitment may not exceed 60 days, starting when the defendant is admitted. Start the calculator from the admission date to see that date." },
      { label: "Restoration period: felony", kind: "note", authority: "CCP art. 46B.073(b)", detail: "Initial restoration commitment may not exceed 120 days, starting when the defendant is admitted." },
      { label: "Extension", kind: "note", authority: "CCP art. 46B.080", detail: "The court may extend restoration once, for up to 60 days." },
    ],
  },
]

const useStyles = makeStyles({
  page: { display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" },
  form: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", alignItems: "end" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  timeline: { listStyle: "none", margin: 0, padding: 0, borderLeft: "3px solid var(--tmhl-gold-bright)", marginLeft: "8px" },
  item: { position: "relative", padding: "0 0 22px 24px" },
  dot: { position: "absolute", left: "-9px", top: "4px", width: "15px", height: "15px", borderRadius: "50%", backgroundColor: "var(--tmhl-header)", border: "3px solid var(--tmhl-gold-bright)" },
  when: { fontSize: "18px", fontWeight: tokens.fontWeightSemibold, fontVariantNumeric: "tabular-nums" },
  row: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },
  detail: { color: tokens.colorNeutralForeground2, fontSize: "14px", lineHeight: "22px", margin: "4px 0 0" },
  muted: { color: tokens.colorNeutralForeground3 },
})

function toLocalInput(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}
const fmt = (d: Date) =>
  d.toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })

function addOffset(start: Date, n: number, unit: Unit) {
  const d = new Date(start)
  if (unit === "hours") d.setTime(d.getTime() + n * 3_600_000)
  else d.setDate(d.getDate() + n)
  return d
}
const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6

export function DeadlinesPage() {
  const s = useStyles()
  const [pathId, setPathId] = useState(PATHWAYS[0].id)
  const [start, setStart] = useState(() => toLocalInput(new Date()))
  const path = PATHWAYS.find((p) => p.id === pathId) ?? PATHWAYS[0]
  const startDate = useMemo(() => (start ? new Date(start) : null), [start])
  const valid = startDate && !isNaN(startDate.getTime())
  const now = Date.now()

  return (
    <div className={s.page}>
      <div>
        <Text as="h1" size={700} weight="semibold">Deadline Calculator</Text>
        <Text as="p" className={s.muted}>Pick a pathway and enter the starting date and time to see each statutory deadline.</Text>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          Draft reference, pending review by a qualified Texas attorney. Legal holidays are not counted, and local rules
          or court orders may differ. Always confirm against the current statute. Nothing you enter here is saved.
        </MessageBarBody>
      </MessageBar>

      <div className={s.form}>
        <div className={s.field}>
          <Label htmlFor="dl-path">Pathway</Label>
          <Dropdown
            id="dl-path"
            value={path.title}
            selectedOptions={[path.id]}
            onOptionSelect={(_, d) => d.optionValue && setPathId(d.optionValue)}
          >
            {PATHWAYS.map((p) => (
              <Option key={p.id} value={p.id}>{p.title}</Option>
            ))}
          </Dropdown>
        </div>
        <div className={s.field}>
          <Label htmlFor="dl-start">{path.startLabel}</Label>
          <Input id="dl-start" type="datetime-local" value={start} onChange={(_, d) => setStart(d.value)} />
        </div>
      </div>

      <Text className={s.muted}>{path.code}</Text>

      <ol className={s.timeline} aria-label={`${path.title} deadlines`}>
        {path.rules.map((r) => {
          const due = valid && r.offset !== undefined && r.unit ? addOffset(startDate!, r.offset, r.unit) : null
          const passed = due ? due.getTime() < now : false
          return (
            <li key={r.label} className={s.item}>
              <span className={s.dot} aria-hidden />
              <div className={s.row}>
                <Text weight="semibold">{r.label}</Text>
                <Badge appearance="tint" color="informative" size="small">{r.authority}</Badge>
                {r.offset !== undefined && <Badge appearance="outline" size="small">{r.offset} {r.unit}</Badge>}
                {passed && <Badge appearance="filled" color="danger" size="small">Passed</Badge>}
              </div>
              {due && <div className={s.when}>By {fmt(due)}</div>}
              {due && r.weekendRollover && isWeekend(due) && (
                <Text size={200} style={{ color: tokens.colorPaletteDarkOrangeForeground1 }}>
                  This falls on a weekend. The next-business-day rule in the statute applies.
                </Text>
              )}
              <p className={s.detail}>{r.detail}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
