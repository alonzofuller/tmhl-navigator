import { ScenarioLayout } from "../ScenarioLayout"
import type { Step } from "../ScenarioLayout"

const STEPS: Step[] = [
  {
    number: 1,
    title: "Gather what you know from the client or family",
    description: "Before contacting any official source, assemble all information available from the person who hired you. Even partial information narrows the search significantly.",
    actions: [
      "Full legal name and any known aliases or name variations",
      "Date of birth",
      "Any facility name, city, or hospital mentioned",
      "Approximate date of admission or detention",
      "Whether a police officer was involved (may indicate Ch. 573 emergency detention)",
      "Whether the person was transferred from a jail or court (may indicate Art. 46B)",
    ],
    authority: "No statute required — information gathering",
  },
  {
    number: 2,
    title: "Contact the county probate court mental health clerk",
    description: "The probate court is the most direct official source for pending Ch. 574 matters. The clerk can search by name and date of birth.",
    actions: [
      "Identify the county of likely commitment (county where patient was last located)",
      "Call the probate court clerk's office and ask about pending mental health matters",
      "Provide full name and date of birth",
      "Ask: cause number, date filed, type of proceeding, assigned judge, and appointed counsel",
    ],
    authority: "Court records are public (Tex. R. Civ. P. 76a; probate court records)",
    phoneScript: `"Good morning. I'm [Name], an attorney representing [Client's full name], date of birth [DOB]. I'm trying to locate a pending mental health proceeding. Can you search your docket for a matter filed under that name and date of birth? I'm particularly looking for the cause number, type of proceeding, any scheduled hearings, and the name of appointed counsel."`,
    warning: "Do not ask a court clerk to 'locate' a patient — ask about court records. If the clerk says no matter is pending, the commitment may be in a different county, or may be a Ch. 573 emergency hold that has not yet resulted in a court filing.",
  },
  {
    number: 3,
    title: "Contact the Local Mental Health Authority (LMHA)",
    description: "The LMHA for the county coordinates mental health services and may know of an emergency detention or transport to a facility, even without a court cause number.",
    actions: [
      "Identify the county LMHA (see Professional Directory)",
      "Call intake and explain you are attorney representing a named individual",
      "Ask whether the LMHA has record of a referral, transport, or crisis response for that person",
      "Ask for facility name if known",
    ],
    authority: "LMHA coordinates services; no statutory compulsion to disclose location to attorney absent court order — but most will confirm facility if you identify as counsel",
  },
  {
    number: 4,
    title: "Contact area psychiatric facilities directly",
    description: "If the county is known, contact inpatient psychiatric facilities in that county. Facility registration desks are limited in what they can confirm, but facility attorneys can often confirm that counsel for a patient is being sought.",
    actions: [
      "Call facility legal/privacy department (not general admissions) and identify yourself as counsel",
      "State client's name and DOB and ask the legal dept to confirm whether your client is present",
      "Cite § 574.003(c) — counsel for the proposed patient has statutory access rights",
      "If refused, request written statement of the reason",
    ],
    authority: "H.S.C. § 574.003(c)",
    isDecision: true,
    branches: [
      "Facility confirms presence → proceed to records request and attorney visit",
      "Facility denies or refuses to confirm → document refusal, escalate to court",
      "No match at any facility → consider Ch. 573 hold may have ended, patient may have been released",
    ],
  },
  {
    number: 5,
    title: "Contact the county jail mental health liaison",
    description: "If family believes the person may be in custody, the county jail may have transported the person to a facility. Jail mental health liaisons coordinate these transfers.",
    actions: [
      "Call the county jail mental health unit or classification department",
      "Provide client name and DOB",
      "Ask whether the person was booked and subsequently transferred to a mental health facility",
    ],
    authority: "Jail records are accessible to counsel of record",
  },
]

export function UnknownPatientIdPage() {
  return (
    <ScenarioLayout
      badge="Scenario 1"
      title="Unknown Patient ID"
      subtitle="Patient is in a facility but attorney has no ID, cause number, or facility name."
      situation="A family member has hired you to represent their relative who was taken to a psychiatric facility. You have only the patient's name and approximate location. No cause number, no facility name, and the hospital has not confirmed the patient is there. You need to locate the proceeding and establish representation before the probable cause hearing."
      steps={STEPS}
      escalation={[
        "If no court matter found and family insists person is hospitalized: file emergency motion in the county of last known location requesting the court to identify any pending matter",
        "If facility denies access to counsel despite § 574.003(c) citation: file emergency motion for access order in probate court",
        "Contact the Texas HHSC Office of Consumer Services for assistance locating state hospital placements",
      ]}
      relatedScenarios={[
        { label: "Unknown Cause Number", path: "/attorney/unknown-cause-number" },
        { label: "Hospital Cites HIPAA", path: "/attorney/hospital-cites-hipaa" },
        { label: "Patient Cannot Sign", path: "/attorney/patient-cannot-sign" },
      ]}
    />
  )
}
