import { ScenarioLayout } from "../ScenarioLayout"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Search the county probate court's online docket",
    description: "Most Texas counties with active mental health dockets provide online access or public terminal access at the clerk's office. Dallas and Harris County probate courts have online case search systems.",
    actions: [
      "Visit the county probate court website and search by party name and DOB",
      "Dallas: search at dallas-probatecourt.com or the county clerk portal",
      "Harris: search at HarrisCounty.gov or probate court portal",
      "Other counties: contact clerk directly for a name search",
    ],
    authority: "Court records are public (Tex. R. Civ. P. 76a)",
  },
  {
    number: 2,
    title: "Contact the probate court mental health clerk by phone",
    description: "Even if the online docket shows nothing, a clerk can search manually. The mental health clerk tracks active commitment matters separately from general probate docket in most counties.",
    actions: [
      "Call the probate court mental health clerk",
      "Provide full name and DOB",
      "Ask for: cause number, date of filing, assigned judge, appointed counsel, upcoming hearings",
      "Ask whether the matter is under seal or restricted access",
    ],
    phoneScript: `"I'm [Name], attorney for [Client name], DOB [DOB]. I need to locate a pending mental health proceeding. Can you search the mental health docket for a matter filed in that name? I'm looking for the cause number, hearing dates, and name of appointed counsel."`,
    authority: "Tex. R. Civ. P. 76a — court records presumptively public",
  },
  {
    number: 3,
    title: "Request a certified copy of the docket sheet",
    description: "Once the cause number is found, request the docket sheet to get the full procedural history, hearing dates, and attorney of record.",
    actions: [
      "Request a certified copy of the docket sheet in person or by phone",
      "Review for: application date, OPC date, probable cause hearing, final hearing, and counsel",
      "Note whether a probable cause hearing has already occurred (may affect your options)",
    ],
    authority: "Court records are publicly accessible",
  },
  {
    number: 4,
    title: "Contact appointed counsel directly",
    description: "Once identified, contact appointed counsel. They will have the file, know the hearing schedule, and can advise on the current status of the proceeding.",
    actions: [
      "Call or email appointed counsel with your identity and representation",
      "Ask for: copies of application, medical certificates, OPC, any evaluations",
      "Confirm upcoming hearing dates and whether a probable cause hearing has occurred",
      "Discuss coordination during transition of representation",
    ],
    authority: "TRCP Rule 10 (substitution of counsel); Tex. Disciplinary R. Prof'l Conduct 1.05",
    isDecision: true,
    branches: [
      "Appointed counsel cooperates → proceed to substitution (Scenario 3)",
      "Appointed counsel objects to substitution → court must resolve",
      "No appointed counsel found → verify court has complied with § 574.003 appointment obligation",
    ],
  },
]

export function UnknownCauseNumberPage() {
  return (
    <ScenarioLayout
      badge="Scenario 2"
      title="Unknown Cause Number"
      subtitle="A court proceeding is believed to exist but the attorney has no docket number or filing information."
      situation="You know your client is in a commitment proceeding — the facility confirmed the patient is there — but you have no cause number, don't know which court has jurisdiction, and have not been able to get the docket. The probable cause hearing may be imminent."
      steps={STEPS}
      escalation={[
        "If clerk cannot locate a matter by name: request the clerk search by facility transport date",
        "If no matter found and 72-hour window is approaching: file appearance in the most likely probate court and request the clerk to identify the correct cause number",
        "Contact the facility social worker who coordinates legal notice — they typically have the cause number",
      ]}
      relatedScenarios={[
        { label: "Unknown Patient ID", path: "/attorney/unknown-patient-id" },
        { label: "Appointed Counsel Assigned", path: "/attorney/appointed-counsel-assigned" },
      ]}
    />
  )
}
