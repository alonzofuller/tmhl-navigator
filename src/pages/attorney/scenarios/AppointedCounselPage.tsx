import { ScenarioLayout } from "../ScenarioLayout"
import { MessageBar, MessageBarBody, Text } from "@fluentui/react-components"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Confirm client's informed decision to retain separate counsel",
    description: "Before taking any action toward substitution, confirm that the patient (your client) has the capacity to make this decision and genuinely wants retained counsel. Do not equate hospitalization with incapacity.",
    actions: [
      "Visit the client in person at the facility before the probable cause hearing",
      "Confirm the client understands the difference between retained and appointed counsel",
      "Confirm client's specific instructions — does the client want you to substitute, or appear alongside appointed counsel?",
      "Document this conversation and the client's stated wishes",
    ],
    authority: "H.S.C. § 576.002 — hospitalization does not establish incapacity; Tex. Disciplinary R. Prof'l Conduct 1.02",
    warning: "Do not assume the client wants you to substitute just because a family member hired you. The client is your client — not the family. Confirm the client's wishes directly.",
  },
  {
    number: 2,
    title: "Contact appointed counsel and introduce yourself",
    description: "Professional courtesy and ethical obligations require you to contact appointed counsel before filing any substitution papers. Appointed counsel has the file and hearing information you need.",
    actions: [
      "Contact appointed counsel by phone or email",
      "Introduce yourself and explain that you have been retained by the client",
      "Ask for the procedural history, upcoming hearing dates, and any evaluations or motions already filed",
      "Discuss the client's wishes and the transition plan",
    ],
    authority: "Tex. Disciplinary R. Prof'l Conduct 4.02 (communication with represented persons — not applicable here since client consented, but coordinate professionally)",
  },
  {
    number: 3,
    title: "File a motion to substitute counsel (TRCP Rule 10)",
    description: "Substitution of counsel in a civil proceeding requires a written motion under TRCP Rule 10, signed by both outgoing and incoming counsel, or an order on motion if outgoing counsel will not sign.",
    actions: [
      "Draft Motion to Substitute Counsel (see template REP-002)",
      "Have motion signed by appointed counsel if willing",
      "If appointed counsel will not sign, file motion without signature and set for hearing",
      "File and serve motion on all parties: state's counsel, appointed counsel, and facility",
      "Obtain signed order from the court before treating substitution as complete",
    ],
    authority: "TRCP Rule 10",
    docs: ["REP-002"],
    isDecision: true,
    branches: [
      "Appointed counsel signs → file agreed substitution, obtain court order",
      "Appointed counsel objects → file motion, appear at hearing, court resolves",
      "Court approves substitution → retained counsel now attorney of record",
    ],
  },
  {
    number: 4,
    title: "Serve letter of representation on facility and state's counsel",
    description: "Once you are attorney of record, notify the facility in writing so you can exercise your § 574.003(c) access rights.",
    actions: [
      "Send letter of representation to: facility legal/privacy dept, facility social worker, state's counsel",
      "Cite § 574.003(c) — counsel for proposed patient has access to patient and records",
      "Request in-person confidential attorney-client visit",
      "Request copies of: application, medical certificates, OPC, evaluations, treatment plan",
    ],
    authority: "H.S.C. § 574.003(c)",
    docs: ["REP-001"],
  },
]

export function AppointedCounselPage() {
  return (
    <ScenarioLayout
      badge="Scenario 3"
      title="Appointed Counsel Already Assigned"
      subtitle="A court-appointed attorney is already in the case; retained attorney seeks to enter and substitute."
      situation="The court has appointed an attorney for your client under § 574.003. A family member has now retained you to represent the client. You need to enter the case, coordinate with appointed counsel, and properly substitute without leaving the client unrepresented during the transition."
      steps={STEPS}
      escalation={[
        "If appointed counsel refuses to cooperate: file motion with court requesting order requiring disclosure of case file to incoming counsel",
        "If client's capacity to retain counsel is disputed: seek independent capacity evaluation",
        "If the probable cause hearing is within 24 hours: appear at the hearing even before substitution is complete, noting your appearance for the record",
      ]}
      relatedScenarios={[
        { label: "Unknown Cause Number", path: "/attorney/unknown-cause-number" },
        { label: "Patient Cannot Sign", path: "/attorney/patient-cannot-sign" },
        { label: "Representation & Substitution Overview", path: "/attorney/representation" },
      ]}
    >
      <MessageBar intent="info">
        <MessageBarBody>
          <Text size={300}><strong>Representation vs. substitution:</strong> You are not automatically attorney of record when retained. Appointed counsel remains attorney of record until a court order of substitution is entered. Both attorneys have responsibilities during the transition period — coordinate carefully to avoid gaps in representation near hearing deadlines.</Text>
        </MessageBarBody>
      </MessageBar>
    </ScenarioLayout>
  )
}
