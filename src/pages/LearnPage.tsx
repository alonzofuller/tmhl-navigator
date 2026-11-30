import { Badge, Button, Checkbox, Input, MessageBar, MessageBarBody, ProgressBar, Text, makeStyles, tokens } from "@fluentui/react-components"
import { ArrowRight16Regular, Search20Regular } from "@fluentui/react-icons"
import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"

// "New to mental health law?" start-here path and glossary.
// DRAFT: plain-language orientation only, pending review by a qualified Texas attorney.

interface Lesson {
  id: string
  title: string
  minutes: number
  summary: string
  points: string[]
  links: { label: string; to: string }[]
}

const LESSONS: Lesson[] = [
  {
    id: "map",
    title: "The big picture: two systems",
    minutes: 5,
    summary:
      "Texas mental health law runs on two tracks. The civil track (Health and Safety Code, Title 7) decides whether a person can be held or treated against their will. The criminal track (Code of Criminal Procedure, chapter 46B and related articles) deals with people charged with crimes whose mental illness affects the case.",
    points: [
      "Civil cases are about treatment and liberty, not guilt. The person is a \"proposed patient,\" not a defendant.",
      "Criminal cases ask questions like competency to stand trial, insanity, bond conditions and diversion.",
      "The same person can be in both systems at once, so know which one a court date belongs to.",
    ],
    links: [
      { label: "Civil Commitment overview", to: "/civil" },
      { label: "Criminal Mental Health overview", to: "/criminal" },
    ],
  },
  {
    id: "front-door",
    title: "How people enter the system",
    minutes: 8,
    summary:
      "Most civil cases start in one of three ways: a voluntary admission, an emergency detention by a peace officer or on a judge's warrant, or an application for court-ordered services.",
    points: [
      "Voluntary patients can ask to leave. The facility then has a short, fixed time to discharge them or start the involuntary process.",
      "Emergency detention is short-term and starts strict clocks, including a physician examination and a release deadline.",
      "An order of protective custody keeps a person held while an application for court-ordered services is pending.",
    ],
    links: [
      { label: "Voluntary admission", to: "/civil/voluntary-admission" },
      { label: "Emergency detention", to: "/civil/emergency-detention" },
      { label: "Warrants", to: "/civil/warrants" },
      { label: "Protective custody (OPC)", to: "/civil/opc" },
    ],
  },
  {
    id: "clocks",
    title: "The clocks that matter",
    minutes: 6,
    summary:
      "Mental health cases move in hours and days, not months. Missing a deadline can mean a person must be released, or that their rights were violated.",
    points: [
      "Learn the emergency detention clock, the probable cause hearing clock and the final hearing clock first.",
      "Weekend and holiday rules can move some deadlines. Always check the statute.",
      "Use the Deadline Calculator to lay out every date from a starting time.",
    ],
    links: [
      { label: "Deadline Calculator", to: "/deadlines" },
      { label: "Hearings", to: "/civil/hearings" },
    ],
  },
  {
    id: "hearing",
    title: "The hearing and the order",
    minutes: 10,
    summary:
      "A court can order temporary or extended inpatient or outpatient services only after a hearing, on proof by clear and convincing evidence, supported by certificates of medical examination.",
    points: [
      "The proposed patient has the right to an attorney, to be present, and to challenge the evidence.",
      "Temporary orders are short. Extended orders require more proof and last longer.",
      "Orders to administer psychoactive medication are a separate request with their own hearing.",
    ],
    links: [
      { label: "Involuntary commitment", to: "/civil/involuntary-commitment" },
      { label: "Extended services", to: "/civil/extended" },
      { label: "Medication orders", to: "/civil/medication" },
      { label: "Discharge and release", to: "/civil/discharge" },
    ],
  },
  {
    id: "lawyer",
    title: "Representing the client",
    minutes: 10,
    summary:
      "Appointed counsel often meets the client hours before the hearing, in a locked facility, with little information. The Attorney Access section walks through the practical problems.",
    points: [
      "Finding the client and the cause number is often the first obstacle.",
      "Facilities sometimes cite HIPAA to refuse an attorney. Know the rules on access to your own client.",
      "Rights to counsel and to records belong to the patient. Know them before you walk in.",
    ],
    links: [
      { label: "Attorney Access overview", to: "/attorney" },
      { label: "Hospital cites HIPAA", to: "/attorney/hospital-cites-hipaa" },
      { label: "Patient rights", to: "/rights" },
    ],
  },
  {
    id: "criminal",
    title: "When there is a criminal charge",
    minutes: 10,
    summary:
      "If a defendant may not understand the proceedings or be able to help their lawyer, the court must address competency before the case can go forward. Other tools include mental health bonds and diversion programs.",
    points: [
      "Competency is about the present: can the defendant understand and assist now?",
      "Insanity is about the past: the defendant's state of mind at the time of the offense.",
      "Diversion and mental health bonds can keep people with mental illness out of jail when appropriate.",
    ],
    links: [
      { label: "Competency to stand trial", to: "/criminal/competency" },
      { label: "Insanity", to: "/criminal/insanity" },
      { label: "Bonds", to: "/criminal/bonds" },
      { label: "Diversion", to: "/criminal/diversion" },
    ],
  },
  {
    id: "local",
    title: "Your county and your tools",
    minutes: 5,
    summary:
      "Courts and crisis services differ county to county. Start with your county center, then keep the statutes and documents close at hand.",
    points: [
      "Dallas and Harris have full county centers. Other counties are in the statewide directory.",
      "Confirm every contact with an official source before relying on it.",
      "Bookmark the pages you use most so they are one click away.",
    ],
    links: [
      { label: "Dallas County", to: "/dallas" },
      { label: "Harris County", to: "/harris" },
      { label: "County directory", to: "/statewide/counties" },
      { label: "Statutes", to: "/statutes" },
      { label: "Forms and documents", to: "/documents" },
    ],
  },
]

const GLOSSARY: { term: string; def: string }[] = [
  { term: "Application for court-ordered mental health services", def: "The sworn filing that asks a court to order inpatient or outpatient treatment for a proposed patient." },
  { term: "Certificate of medical examination (CME)", def: "A physician's sworn certificate, based on a recent examination, stating whether the person meets the criteria for court-ordered services." },
  { term: "Clear and convincing evidence", def: "The standard of proof for court-ordered services. Higher than \"more likely than not,\" lower than \"beyond a reasonable doubt.\"" },
  { term: "Competency to stand trial", def: "Whether a criminal defendant currently has a rational and factual understanding of the proceedings and can consult with their lawyer." },
  { term: "Court-ordered outpatient services", def: "Treatment ordered by a court that the patient receives while living in the community instead of a hospital." },
  { term: "Emergency detention (ED)", def: "A short-term hold, started by a peace officer or on a judge's warrant, so a person who appears to be a substantial risk of harm can be examined." },
  { term: "Extended services", def: "A longer court order for mental health services, requiring additional findings beyond a temporary order." },
  { term: "Insanity (not guilty by reason of insanity)", def: "An affirmative defense: because of severe mental disease or defect, the defendant did not know the conduct was wrong at the time of the offense." },
  { term: "Jail-based competency restoration", def: "Treatment provided in a jail setting to restore a defendant's competency to stand trial." },
  { term: "Local mental health authority (LMHA)", def: "The public entity responsible for mental health services in a service area, often involved in screening and outpatient services." },
  { term: "Order of protective custody (OPC)", def: "A court order that keeps a person in custody while an application for court-ordered services is pending." },
  { term: "Order to administer psychoactive medication", def: "A separate court order allowing medication to be given to a patient who refuses it." },
  { term: "Peace officer", def: "A law enforcement officer authorized to take a person into custody for emergency detention when the legal criteria are met." },
  { term: "Probable cause hearing", def: "An early hearing to decide whether there is probable cause to keep holding the person until the final hearing." },
  { term: "Proposed patient", def: "The person who is the subject of an application for court-ordered mental health services." },
  { term: "Substantial risk of serious harm", def: "A core element of emergency detention: the person is likely to cause serious harm to themselves or others if not restrained." },
  { term: "Temporary services", def: "A short-term court order for inpatient or outpatient mental health services." },
  { term: "Voluntary admission", def: "Admission to a facility at the person's own request. The patient may ask to be discharged." },
]

const KEY = "tmhl_learn_done"
function loadDone(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]")
  } catch {
    return []
  }
}

const useStyles = makeStyles({
  page: { display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" },
  muted: { color: tokens.colorNeutralForeground3 },
  progress: { display: "flex", flexDirection: "column", gap: "6px" },
  lesson: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderLeft: "4px solid var(--tmhl-gold-bright)",
    borderRadius: "6px",
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  done: { opacity: 0.75, borderLeft: `4px solid ${tokens.colorPaletteGreenBorderActive}` },
  head: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" },
  num: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    backgroundColor: "var(--tmhl-header)",
    color: "#D6BC86",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: tokens.fontWeightSemibold,
    flexShrink: 0,
  },
  h2: { margin: 0, fontSize: "18px", fontWeight: tokens.fontWeightSemibold, flex: 1 },
  p: { margin: 0, color: tokens.colorNeutralForeground2, lineHeight: "24px" },
  ul: { margin: 0, paddingLeft: "20px", color: tokens.colorNeutralForeground2, lineHeight: "24px" },
  links: { display: "flex", gap: "8px", flexWrap: "wrap" },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 10px",
    borderRadius: "14px",
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    textDecoration: "none",
    color: "var(--tmhl-accent)",
    fontSize: "13px",
    ":hover": { backgroundColor: "rgba(201,169,110,0.18)" },
  },
  gloss: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "12px" },
  term: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    borderRadius: "6px",
    padding: "14px 16px",
  },
  sectionTitle: { margin: "12px 0 0", fontSize: "22px", fontWeight: tokens.fontWeightSemibold },
})

export function LearnPage() {
  const s = useStyles()
  const [done, setDone] = useState<string[]>(loadDone)
  const [q, setQ] = useState("")
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(done))
    } catch {
      /* progress just won't persist */
    }
  }, [done])
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))
  const terms = useMemo(() => {
    const t = q.trim().toLowerCase()
    return t ? GLOSSARY.filter((g) => (g.term + " " + g.def).toLowerCase().includes(t)) : GLOSSARY
  }, [q])
  const count = LESSONS.filter((l) => done.includes(l.id)).length
  const total = LESSONS.reduce((n, l) => n + l.minutes, 0)

  return (
    <div className={s.page}>
      <div>
        <Text as="h1" size={700} weight="semibold">New to Mental Health Law?</Text>
        <Text as="p" className={s.muted}>
          A start-here path in {LESSONS.length} short lessons, about {total} minutes in all, plus a glossary of the terms you will hear in court.
        </Text>
      </div>

      <MessageBar intent="info">
        <MessageBarBody>
          Plain-language orientation, in draft pending review by a qualified Texas attorney. It is not legal advice.
          Each lesson links to the detailed pages with statutory citations.
        </MessageBarBody>
      </MessageBar>

      <div className={s.progress}>
        <Text weight="semibold">{count} of {LESSONS.length} lessons complete</Text>
        <ProgressBar value={count / LESSONS.length} thickness="large" aria-label="Learning path progress" />
        {count > 0 && (
          <Button appearance="subtle" size="small" style={{ alignSelf: "flex-start" }} onClick={() => setDone([])}>
            Start over
          </Button>
        )}
      </div>

      {LESSONS.map((l, i) => {
        const isDone = done.includes(l.id)
        return (
          <section key={l.id} className={`${s.lesson} ${isDone ? s.done : ""}`} aria-labelledby={`lesson-${l.id}`}>
            <div className={s.head}>
              <span className={s.num}>{i + 1}</span>
              <h2 id={`lesson-${l.id}`} className={s.h2}>{l.title}</h2>
              <Badge appearance="outline" size="small">{l.minutes} min</Badge>
            </div>
            <p className={s.p}>{l.summary}</p>
            <ul className={s.ul}>
              {l.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <div className={s.links}>
              {l.links.map((k) => (
                <Link key={k.to} to={k.to} className={s.link}>
                  {k.label} <ArrowRight16Regular />
                </Link>
              ))}
            </div>
            <Checkbox checked={isDone} onChange={() => toggle(l.id)} label="I have finished this lesson" />
          </section>
        )
      })}

      <h2 className={s.sectionTitle} id="glossary">Glossary</h2>
      <Input
        contentBefore={<Search20Regular />}
        placeholder="Find a term"
        value={q}
        onChange={(_, d) => setQ(d.value)}
        aria-label="Find a glossary term"
        style={{ maxWidth: "420px" }}
      />
      <div className={s.gloss}>
        {terms.map((g) => (
          <div key={g.term} className={s.term}>
            <Text weight="semibold" block>{g.term}</Text>
            <Text size={300} className={s.muted}>{g.def}</Text>
          </div>
        ))}
        {terms.length === 0 && <Text className={s.muted}>No terms match.</Text>}
      </div>
    </div>
  )
}
