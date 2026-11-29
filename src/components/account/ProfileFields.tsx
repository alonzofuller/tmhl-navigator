import { Checkbox, Dropdown, Field, Input, makeStyles, Option } from "@fluentui/react-components"
import { AREA_OPTIONS, COUNTY_OPTIONS, ROLE_OPTIONS, labelFor } from "../../data/accountOptions"

export interface ProfileDraft {
  displayName: string
  role: string
  organization: string
  barNumber: string
  primaryCounty: string
  practiceAreas: string[]
}

export const emptyDraft: ProfileDraft = {
  displayName: "",
  role: "",
  organization: "",
  barNumber: "",
  primaryCounty: "",
  practiceAreas: [],
}

const useStyles = makeStyles({
  stack: { display: "flex", flexDirection: "column", gap: "16px" },
  areas: { display: "flex", flexDirection: "column", gap: "4px" },
})

type Section = "identity" | "practice"

export function ProfileFields({
  draft,
  onChange,
  sections = ["identity", "practice"],
}: {
  draft: ProfileDraft
  onChange: (d: ProfileDraft) => void
  sections?: Section[]
}) {
  const styles = useStyles()
  const set = (patch: Partial<ProfileDraft>) => onChange({ ...draft, ...patch })
  const lawyer = draft.role === "attorney" || draft.role === "prosecutor"

  return (
    <div className={styles.stack}>
      {sections.includes("identity") && (
        <>
          <Field label="Name as it should appear" required>
            <Input value={draft.displayName} maxLength={120} onChange={(_, d) => set({ displayName: d.value })} />
          </Field>
          <Field label="Professional role" required>
            <Dropdown
              placeholder="Choose your role"
              value={draft.role ? labelFor(ROLE_OPTIONS, draft.role) : ""}
              selectedOptions={draft.role ? [draft.role] : []}
              onOptionSelect={(_, d) => set({ role: d.optionValue ?? "" })}
            >
              {ROLE_OPTIONS.map((o) => (
                <Option key={o.value} value={o.value}>
                  {o.label}
                </Option>
              ))}
            </Dropdown>
          </Field>
          <Field label="Organization or office" hint="Optional. For example, Dallas County Public Defender.">
            <Input value={draft.organization} maxLength={160} onChange={(_, d) => set({ organization: d.value })} />
          </Field>
          {lawyer && (
            <Field label="State Bar of Texas number" hint="Optional. Not verified by this application.">
              <Input
                value={draft.barNumber}
                maxLength={20}
                inputMode="numeric"
                onChange={(_, d) => set({ barNumber: d.value.replace(/[^0-9]/g, "") })}
              />
            </Field>
          )}
        </>
      )}
      {sections.includes("practice") && (
        <>
          <Field label="Primary county" required>
            <Dropdown
              placeholder="Choose a county"
              value={draft.primaryCounty ? labelFor(COUNTY_OPTIONS, draft.primaryCounty) : ""}
              selectedOptions={draft.primaryCounty ? [draft.primaryCounty] : []}
              onOptionSelect={(_, d) => set({ primaryCounty: d.optionValue ?? "" })}
            >
              {COUNTY_OPTIONS.map((o) => (
                <Option key={o.value} value={o.value}>
                  {o.label}
                </Option>
              ))}
            </Dropdown>
          </Field>
          <Field label="Areas you work in" hint="These appear first on your dashboard.">
            <div className={styles.areas}>
              {AREA_OPTIONS.map((o) => (
                <Checkbox
                  key={o.value}
                  label={o.label}
                  checked={draft.practiceAreas.includes(o.value)}
                  onChange={(_, d) =>
                    set({
                      practiceAreas: d.checked
                        ? [...draft.practiceAreas, o.value]
                        : draft.practiceAreas.filter((a) => a !== o.value),
                    })
                  }
                />
              ))}
            </div>
          </Field>
        </>
      )}
    </div>
  )
}

export function draftToArgs(d: ProfileDraft) {
  return {
    displayName: d.displayName,
    role: d.role,
    organization: d.organization || undefined,
    barNumber: d.barNumber || undefined,
    primaryCounty: d.primaryCounty,
    practiceAreas: d.practiceAreas,
  }
}
