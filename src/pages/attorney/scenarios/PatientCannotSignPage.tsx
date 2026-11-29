import { ScenarioLayout } from "../ScenarioLayout"
import { MessageBar, MessageBarBody, Text } from "@fluentui/react-components"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Distinguish the reason the patient cannot sign",
    description: "The legal response depends on WHY the patient cannot sign. Each reason has a different pathway.",
    actions: [
      "Confirm whether the patient is sedated/medicated (temporary physical inability)",
      "Confirm whether the patient lacks mental capacity to execute documents",
      "Confirm whether the patient is physically present but refusing to sign",
      "Confirm whether there is a guardianship or LAR (Legally Authorized Representative) in place",
    ],
    isDecision: true,
    branches: [
      "Medicated/sedated (temporary) → see Step 2: use § 574.003(c) while awaiting capacity",
      "Lacks mental capacity → see Step 3: LAR and court-ordered access",
      "Refuses to sign → see Step 4: patient's right to refuse and attorney's options",
      "Guardian or LAR exists → see Step 5",
    ],
    authority: "H.S.C. § 576.002 — hospitalization alone does not establish legal incapacity",
  },
  {
    number: 2,
    title: "Medicated or sedated — use § 574.003(c) independently",
    description: "If the patient is temporarily unable to sign due to medication or sedation, your statutory access right under § 574.003(c) does not require patient signature. The access right belongs to the attorney as counsel for the proposed patient in a court proceeding.",
    actions: [
      "Assert § 574.003(c) access right in writing to the facility — this requires no patient authorization",
      "Request in-person visit when patient is sufficiently alert to communicate",
      "Request records from the pending proceeding (application, certificates, OPC, orders)",
      "Document the patient's status at each visit and confirm consent when patient is alert",
    ],
    authority: "H.S.C. § 574.003(c) — counsel's access right does not depend on patient authorization",
  },
  {
    number: 3,
    title: "Patient lacks capacity — identify LAR and seek court access",
    description: "If the patient genuinely lacks capacity to authorize records (a clinical determination separate from hospitalization), a Legally Authorized Representative (LAR) may be able to authorize on the patient's behalf. If no LAR, seek a court order.",
    actions: [
      "Identify whether a guardian or court-appointed LAR exists",
      "Contact the LAR and explain the purpose of representation",
      "LAR may execute HIPAA authorization for release of information",
      "If no LAR exists: file motion in probate court for access order under § 574.003(c)",
    ],
    authority: "H.S.C. § 166.002 (LAR definition); H.S.C. § 574.003(c)",
    warning: "Do not assume the family member who hired you is the LAR. Texas law has a specific hierarchy for LARs (H.S.C. § 166.039). A spouse, parent, adult child, or sibling may qualify — confirm the hierarchy and document.",
  },
  {
    number: 4,
    title: "Patient refuses to sign — patient's right and attorney's obligations",
    description: "A patient who has capacity may refuse to sign an authorization. This does not eliminate attorney access under § 574.003(c), but it does raise ethical questions about the scope of representation.",
    actions: [
      "If patient refuses attorney's representation entirely: document and advise the person who retained you",
      "If patient wants representation but won't sign a specific authorization: use § 574.003(c) for case records",
      "Do not proceed against an expressed wish by a capacitated patient",
    ],
    authority: "Tex. Disciplinary R. Prof'l Conduct 1.02 — attorney must abide by client's decisions",
    isDecision: true,
    branches: [
      "Patient wants representation but won't sign HIPAA form → use § 574.003(c), no HIPAA authorization needed",
      "Patient refuses all representation → advise family, do not enter the case",
    ],
  },
  {
    number: 5,
    title: "Guardian or LAR is in place",
    description: "If a guardian has been appointed by a court, the guardian acts as the client for most purposes. Confirm the scope of the guardianship.",
    actions: [
      "Obtain a copy of the guardianship order to confirm scope",
      "Confirm whether the guardianship covers medical decisions, legal decisions, or both",
      "Take direction from the guardian within the scope of the guardianship",
      "Still confirm the patient's wishes — a patient under guardianship retains certain rights",
    ],
    authority: "Tex. Est. Code §§ 1151.001 et seq. (guardianship duties and scope)",
  },
]

export function PatientCannotSignPage() {
  return (
    <ScenarioLayout
      badge="Scenario 5"
      title="Patient Cannot Sign"
      subtitle="Patient is unable to execute an authorization — alternatives, LAR authority, and statutory access."
      situation="You have been retained to represent a patient in a commitment proceeding, but when you try to have the patient sign an authorization for records or a letter of representation, the patient cannot sign — either because of sedation, medication, lack of capacity, or physical inability. The facility says it cannot release records without a signed authorization."
      steps={STEPS}
      escalation={[
        "File emergency motion for access order if § 574.003(c) letter is refused",
        "Seek independent capacity evaluation if facility claims patient lacks capacity but you disagree",
        "Contact the Texas HHSC Office of Consumer Services for assistance",
      ]}
      relatedScenarios={[
        { label: "Hospital Cites HIPAA", path: "/attorney/hospital-cites-hipaa" },
        { label: "Unable to Communicate", path: "/attorney/unable-to-communicate" },
        { label: "Patient Rights & Advocacy", path: "/attorney/rights" },
      ]}
    >
      <MessageBar intent="info">
        <MessageBarBody>
          <Text size={300}><strong>Key point:</strong> § 574.003(c) access rights for proposed patient's counsel do not require patient signature. HIPAA authorization (45 C.F.R. § 164.508) is a separate pathway — useful when § 574.003(c) is disputed, but not required when that statutory right applies.</Text>
        </MessageBarBody>
      </MessageBar>
    </ScenarioLayout>
  )
}
