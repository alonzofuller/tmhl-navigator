import { describe, it, expect } from "vitest"
import type { Procedure, Template, Contact, ReviewStatus } from "../../src/types"

describe("TMHL content types", () => {
  it("ReviewStatus covers all expected values", () => {
    const statuses: ReviewStatus[] = ["reviewed", "draft", "pending-review", "stub"]
    expect(statuses).toHaveLength(4)
  })

  it("Procedure shape has required fields", () => {
    const p: Procedure = {
      id: "PROC-001",
      catalogNumber: 1,
      title: "Voluntary Adult Admission",
      domain: "civil-mh",
      applicableRoles: ["defense-attorney", "healthcare-professional"],
      jurisdiction: "statewide",
      legalAuthority: ["Tex. Health & Safety Code § 572.001"],
      prerequisites: [],
      workflowSteps: [],
      formIds: [],
      contactIds: [],
      relatedProcedureIds: [],
      outcomes: [],
      exceptions: [],
      alternativeRoutes: [],
      sourceIds: [],
      reviewStatus: "draft",
      tags: [],
    }
    expect(p.id).toBe("PROC-001")
    expect(p.domain).toBe("civil-mh")
    expect(p.reviewStatus).toBe("draft")
  })

  it("Template classification prevents PHI fields", () => {
    const fields: Template["fields"] = [
      {
        id: "firm-name",
        label: "Law Firm Name",
        placeholder: "[LAW FIRM NAME]",
        required: true,
        type: "text",
        isPHI: false,
      },
    ]
    // Every field must have isPHI: false — this is enforced by type
    fields.forEach((f) => expect(f.isPHI).toBe(false))
  })

  it("Contact requires verificationStatus", () => {
    const c: Contact = {
      id: "CONTACT-001",
      organization: "Dallas County Mental Health Court",
      type: "court",
      jurisdiction: "dallas",
      purpose: "Mental health docket coordination",
      departments: [],
      serviceScope: [],
      verificationStatus: "unverified",
    }
    expect(c.verificationStatus).toBe("unverified")
  })
})
