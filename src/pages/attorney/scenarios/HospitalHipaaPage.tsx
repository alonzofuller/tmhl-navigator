import { ScenarioLayout } from "../ScenarioLayout"
import {
  MessageBar,
  MessageBarBody,
  Text,
  tokens,
} from "@fluentui/react-components"
import { Badge } from "../../../components/shared/Badge"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Identify the actual legal basis for the refusal",
    description: "HIPAA does not prohibit disclosures to counsel for a patient in a legal proceeding. Ask the facility to identify the specific provision of HIPAA or state law they believe prohibits disclosure.",
    actions: [
      "Ask facility legal/privacy staff to identify the specific HIPAA provision they are relying on",
      "Ask whether they have reviewed 45 C.F.R. § 164.512(e) (disclosures in judicial proceedings)",
      "Ask whether they have reviewed H.S.C. § 574.003(c) (access rights of proposed patient's counsel)",
      "Request the refusal in writing with the specific legal basis stated",
    ],
    authority: "HIPAA 45 C.F.R. § 164.512(e); H.S.C. § 574.003(c)",
    phoneScript: `"I understand your concern about HIPAA. However, 45 C.F.R. § 164.512(e) expressly permits disclosures in judicial and administrative proceedings in response to a court order or subpoena. Additionally, Texas H.S.C. § 574.003(c) gives counsel for the proposed patient a statutory right of access to the patient and their records. Can you confirm whether your legal team has reviewed these specific provisions? I'd like the basis for your refusal in writing."`,
  },
  {
    number: 2,
    title: "Assert § 574.003(c) — Texas statutory access right",
    description: "Texas H.S.C. § 574.003(c) is an independent statutory basis for attorney access that operates alongside — and may supersede — HIPAA. The facility's HIPAA compliance officer may not be familiar with this Texas-specific provision.",
    actions: [
      "Send written letter citing § 574.003(c) verbatim",
      "State that you are counsel of record (or seeking to be) in the pending Ch. 574 proceeding",
      "Request: in-person confidential attorney visit, copies of the application, medical certificates, OPC, any court orders",
      "Give the facility 24 hours to respond before escalating",
    ],
    authority: "H.S.C. § 574.003(c)",
    docs: ["REP-001"],
    isDecision: true,
    branches: [
      "Facility grants access after § 574.003(c) letter → proceed",
      "Facility still refuses → escalate to court (Step 3)",
      "Facility says they need court order → proceed to Step 3",
    ],
  },
  {
    number: 3,
    title: "Seek a court order for access",
    description: "If the facility refuses access despite the § 574.003(c) letter, file a motion in the probate court for an order requiring access. This converts the HIPAA exception at 45 C.F.R. § 164.512(e)(1)(i) — which permits disclosures pursuant to a court order.",
    actions: [
      "File an emergency motion for access order in the probate court",
      "Attach your § 574.003(c) letter and the facility's written refusal",
      "Request the order by the next business day given the 72-hour/14-day hearing deadlines",
      "Serve the motion on state's counsel and the facility legal department",
    ],
    authority: "HIPAA 45 C.F.R. § 164.512(e)(1)(i); H.S.C. § 574.003(c)",
    warning: "File the motion immediately — do not wait until the hearing. If the court grants access, you have records. If the court hears you at the hearing itself, your preparation time is lost.",
  },
  {
    number: 4,
    title: "Consider patient authorization as a secondary pathway",
    description: "If the patient has capacity, a signed HIPAA authorization (45 C.F.R. § 164.508) is an independent pathway for record disclosure. This is secondary to § 574.003(c) but may be faster in some facilities.",
    actions: [
      "Obtain patient's signed HIPAA authorization (see template CIV-012)",
      "Submit authorization to facility HIM/release of information department",
      "Note: this pathway requires the patient to sign — if the patient cannot sign, see Scenario 5",
    ],
    authority: "HIPAA 45 C.F.R. § 164.508",
    docs: ["CIV-012"],
  },
]

export function HospitalHipaaPage() {
  return (
    <ScenarioLayout
      badge="Scenario 4"
      title="Hospital Cites HIPAA"
      subtitle="Facility refuses attorney access or records, citing HIPAA — legal responses and escalation."
      situation="You have identified yourself as counsel for the proposed patient and requested access to the patient and their records. The facility — often through registration, admissions, or a floor nurse — has told you they 'can't share information due to HIPAA.' You need to know the correct legal response."
      steps={STEPS}
      escalation={[
        "Contact facility chief privacy officer directly (not registration desk)",
        "Cite 45 C.F.R. § 164.512(e) in writing — HIPAA expressly allows disclosures in judicial proceedings",
        "File emergency motion for access order in probate court",
        "Report improper refusal to Texas HHSC Office of Consumer Services if pattern persists",
      ]}
      relatedScenarios={[
        { label: "Unknown Patient ID", path: "/attorney/unknown-patient-id" },
        { label: "Patient Cannot Sign", path: "/attorney/patient-cannot-sign" },
        { label: "HIPAA & Confidentiality Overview", path: "/attorney/hipaa" },
      ]}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: tokens.spacingHorizontalM }}>
        <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM }}>
          <Badge appearance="tint" color="danger" size="small">What HIPAA does NOT prohibit</Badge>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalS, color: tokens.colorNeutralForeground2 }}>
            Disclosures in judicial or administrative proceedings (§ 164.512(e)). Disclosures to the patient's own attorney are generally permissible under multiple HIPAA exceptions.
          </Text>
        </div>
        <div style={{ background: tokens.colorNeutralBackground2, borderRadius: tokens.borderRadiusMedium, padding: tokens.spacingHorizontalM }}>
          <Badge appearance="tint" color="success" size="small">Texas statutory right (§ 574.003(c))</Badge>
          <Text size={300} style={{ display: "block", marginTop: tokens.spacingVerticalS, color: tokens.colorNeutralForeground2 }}>
            Texas law gives counsel for the proposed patient independent access rights. This is not a HIPAA authorization — it is a Texas statutory right that HIPAA must accommodate.
          </Text>
        </div>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Text size={300}><strong>Important:</strong> This module provides general legal information, not advice about any specific refusal. HIPAA analysis requires examination of the specific facts, disclosure type, and legal basis. Verify current regulations and consult a healthcare law specialist for complex refusals.</Text>
        </MessageBarBody>
      </MessageBar>
    </ScenarioLayout>
  )
}
