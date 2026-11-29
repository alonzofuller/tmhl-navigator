import { ScenarioLayout } from "../ScenarioLayout"
import { MessageBar, MessageBarBody, Text } from "@fluentui/react-components"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Identify the barrier to communication",
    description: "The legal response depends on the type of communication barrier. Some are temporary and legally irrelevant to attorney access; others affect the scope of representation.",
    actions: [
      "Contact facility to determine: Is the patient in seclusion or restraint?",
      "Ask: Is the patient sedated or under heavy medication?",
      "Ask: Is the patient in acute crisis or psychiatric emergency?",
      "Ask: When is the next expected window when the patient can communicate?",
      "Ask: Can a telephonic attorney-client call be arranged?",
    ],
    isDecision: true,
    branches: [
      "Seclusion/restraint → facility must allow attorney access in reasonable time; file motion if refused",
      "Sedation → temporary; request visit window; use § 574.003(c) for records in the meantime",
      "Acute crisis → document situation; act on available information for imminent hearing",
      "Patient refuses all communication → patient's right; document and advise family",
    ],
    authority: "H.S.C. § 576.007 — patient right to communicate; H.S.C. § 574.003(c) — attorney access right",
  },
  {
    number: 2,
    title: "Assert attorney-client communication right",
    description: "A patient in a mental health facility retains the right to communicate with their attorney (§ 576.007). The facility cannot categorically refuse attorney-client contact. Reasonable time, place, and manner restrictions are permissible; categorical refusal is not.",
    actions: [
      "Contact facility legal/privacy department in writing",
      "Cite § 576.007 — patient's right to communicate",
      "Cite § 574.003(c) — attorney access right",
      "Request a scheduled, confidential in-person visit at a reasonable time",
      "If in-person not immediately possible: request telephonic call with privacy",
    ],
    authority: "H.S.C. § 576.007; H.S.C. § 574.003(c)",
    phoneScript: `"I am [Name], counsel for [Client name] in Cause No. [number]. Texas H.S.C. § 574.003(c) gives me the right to access my client. Texas H.S.C. § 576.007 gives my client the right to communicate with their attorney. I am requesting a scheduled confidential visit or telephone call. Please have your legal department contact me within 24 hours."`,
  },
  {
    number: 3,
    title: "Prepare for the hearing on available information",
    description: "If the probable cause hearing is imminent and you cannot communicate with your client before it, you must still appear and represent your client's interests based on what you know.",
    actions: [
      "Review the application, medical certificates, and OPC from the court file",
      "Identify weaknesses in the application or medical certificates",
      "Appear at the probable cause hearing and state on the record that you have been unable to communicate with your client due to the facility's restrictions",
      "Request a continuance if communication has been improperly prevented",
      "Object to any evidence that depends on information you could not obtain",
    ],
    authority: "Tex. Disciplinary R. Prof'l Conduct 1.01 (competent representation); H.S.C. § 574.025",
    warning: "Even if you cannot speak with your client, you still have an obligation to appear and represent their interests. Present the strongest possible defense on the record and document the access barrier.",
  },
  {
    number: 4,
    title: "File a motion for continuance if access was wrongfully denied",
    description: "If the facility has improperly blocked attorney-client communication and the hearing is proceeding without adequate preparation time, file a motion for continuance citing the access barrier.",
    actions: [
      "File motion for continuance in probate court",
      "Attach evidence of access requests and facility's refusals",
      "State that the communication barrier prevented meaningful attorney-client consultation",
      "Request the minimum additional time needed to consult with your client",
    ],
    authority: "H.S.C. § 574.031 (continuance for good cause); H.S.C. § 576.007",
  },
]

export function UnableToCommunicatePage() {
  return (
    <ScenarioLayout
      badge="Scenario 6"
      title="Unable to Communicate with Patient"
      subtitle="Patient is sedated, in seclusion, or otherwise unreachable by the attorney before the hearing."
      situation="You have been retained or appointed to represent a patient in a civil commitment proceeding. When you try to visit or call the patient, you are told the patient is in seclusion, heavily sedated, or otherwise not available for a visit. The probable cause hearing is scheduled within 24–48 hours."
      steps={STEPS}
      escalation={[
        "File emergency motion for access order if facility categorically refuses attorney-client contact",
        "Request the court continue the probable cause hearing on grounds that attorney-client communication was improperly prevented",
        "Report to Texas HHSC Office of Consumer Services if the facility has a pattern of blocking attorney access",
        "Contact facility patient advocate or social worker as an intermediary",
      ]}
      relatedScenarios={[
        { label: "Hospital Cites HIPAA", path: "/attorney/hospital-cites-hipaa" },
        { label: "Patient Cannot Sign", path: "/attorney/patient-cannot-sign" },
        { label: "Patient Rights & Advocacy", path: "/attorney/rights" },
      ]}
    >
      <MessageBar intent="warning">
        <MessageBarBody>
          <Text size={300}><strong>Hearing deadline approaching:</strong> If the probable cause hearing is within 72 hours of the OPC and you cannot communicate with your client, appear at the hearing, state the access barrier on the record, and request a continuance. Do not waive your client's rights by failing to appear.</Text>
        </MessageBarBody>
      </MessageBar>
    </ScenarioLayout>
  )
}
