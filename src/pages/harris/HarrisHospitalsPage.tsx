import {
  makeStyles,
  tokens,
  Title1,
  Body1,
  Body1Strong,
  Card,
  CardHeader,
  MessageBar,
  MessageBarBody,
  Input,
  Dropdown,
  Option,
} from "@fluentui/react-components"
import { Badge } from "../../components/shared/Badge"
import {
  BuildingRegular,
  PhoneRegular,
  LocationRegular,
  GlobeRegular,
  CheckmarkCircleRegular,
  DismissCircleRegular,
} from "@fluentui/react-icons"
import { useState, useMemo } from "react"
import { HARRIS_HOSPITALS, type HarrisHospital } from "../../data/harris"

const useStyles = makeStyles({
  page: {
    maxWidth: "100%",
    margin: "0 auto",
    padding: tokens.spacingVerticalXL,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXL,
  },
  badgeRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginBottom: tokens.spacingVerticalS,
  },
  filters: {
    display: "flex",
    gap: tokens.spacingHorizontalM,
    flexWrap: "wrap",
    alignItems: "center",
  },
  filterInput: { minWidth: "200px", flexGrow: 1 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  hospitalCard: { borderLeft: `4px solid var(--tmhl-gold)` },
  cardBody: {
    padding: `0 ${tokens.spacingHorizontalM} ${tokens.spacingVerticalM}`,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
  },
  contactLine: {
    display: "flex",
    gap: tokens.spacingHorizontalXS,
    alignItems: "flex-start",
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
  acceptsRow: {
    display: "flex",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
    marginTop: tokens.spacingVerticalXS,
  },
  acceptItem: {
    display: "flex",
    gap: "4px",
    alignItems: "center",
    fontSize: tokens.fontSizeBase200,
  },
  checkIcon: { color: tokens.colorPaletteGreenForeground1 },
  xIcon: { color: tokens.colorPaletteRedForeground1 },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
  },
  emptyState: {
    textAlign: "center",
    padding: `${tokens.spacingVerticalXXL} 0`,
    color: tokens.colorNeutralForeground3,
  },
})

type HospitalTypeFilter = "all" | "public-psychiatric" | "private-psychiatric" | "general-with-psych" | "community"
type EDFilter = "all" | "yes" | "no"

function typeLabel(t: string) {
  switch (t) {
    case "public-psychiatric": return "Public Psychiatric"
    case "private-psychiatric": return "Private Psychiatric"
    case "general-with-psych": return "General (Psych Unit)"
    case "community": return "Community / Crisis"
    default: return t
  }
}

function HospitalCard({ h }: { h: HarrisHospital }) {
  const styles = useStyles()
  return (
    <Card className={styles.hospitalCard}>
      <CardHeader
        image={<BuildingRegular />}
        header={<Body1Strong>{h.name}</Body1Strong>}
        description={
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
            <Badge appearance="tint" size="small">{typeLabel(h.type)}</Badge>
          </div>
        }
      />
      <div className={styles.cardBody}>
        {h.phone && (
          <div className={styles.contactLine}>
            <PhoneRegular style={{ flexShrink: 0 }} />
            <span>Main: {h.phone}</span>
          </div>
        )}
        {h.emergencyPhone && h.emergencyPhone !== h.phone && (
          <div className={styles.contactLine}>
            <PhoneRegular style={{ flexShrink: 0 }} />
            <span>Emergency: {h.emergencyPhone}</span>
          </div>
        )}
        {h.admissionsPhone && (
          <div className={styles.contactLine}>
            <PhoneRegular style={{ flexShrink: 0 }} />
            <span>Admissions: {h.admissionsPhone}</span>
          </div>
        )}
        {h.address && (
          <div className={styles.contactLine}>
            <LocationRegular style={{ flexShrink: 0, marginTop: "1px" }} />
            <span>{h.address}</span>
          </div>
        )}
        {h.bedCount && (
          <div className={styles.contactLine}><span>Beds: {h.bedCount}</span></div>
        )}
        {h.officialUrl && (
          <div className={styles.contactLine}>
            <GlobeRegular style={{ flexShrink: 0 }} />
            <a href={h.officialUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--tmhl-gold)" }}>
              Official Website
            </a>
          </div>
        )}
        <div className={styles.acceptsRow}>
          <div className={styles.acceptItem}>
            {h.acceptsEmergencyDetention
              ? <CheckmarkCircleRegular className={styles.checkIcon} />
              : <DismissCircleRegular className={styles.xIcon} />}
            <span>Ch. 573 ED</span>
          </div>
          <div className={styles.acceptItem}>
            {h.acceptsVoluntary
              ? <CheckmarkCircleRegular className={styles.checkIcon} />
              : <DismissCircleRegular className={styles.xIcon} />}
            <span>Voluntary</span>
          </div>
          {h.medicaidAccepted && (
            <div className={styles.acceptItem}>
              <CheckmarkCircleRegular className={styles.checkIcon} />
              <span>Medicaid</span>
            </div>
          )}
          {h.medicareAccepted && (
            <div className={styles.acceptItem}>
              <CheckmarkCircleRegular className={styles.checkIcon} />
              <span>Medicare</span>
            </div>
          )}
        </div>
        {h.notes && (
          <div className={styles.unverifiedNote}>⚠ {h.notes}</div>
        )}
      </div>
    </Card>
  )
}

export default function HarrisHospitalsPage() {
  const styles = useStyles()
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<HospitalTypeFilter>("all")
  const [edFilter, setEdFilter] = useState<EDFilter>("all")

  const filtered = useMemo(() => {
    let list = HARRIS_HOSPITALS
    if (typeFilter !== "all") list = list.filter((h) => h.type === typeFilter)
    if (edFilter === "yes") list = list.filter((h) => h.acceptsEmergencyDetention)
    if (edFilter === "no") list = list.filter((h) => !h.acceptsEmergencyDetention)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          (h.address ?? "").toLowerCase().includes(q) ||
          (h.notes ?? "").toLowerCase().includes(q)
      )
    }
    return list
  }, [search, typeFilter, edFilter])

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Harris County</Badge>
          <Badge appearance="outline">Hospital Directory</Badge>
          <Badge appearance="outline" color="danger">DRAFT — Verify All Details</Badge>
        </div>
        <Title1>Harris County Hospital Directory</Title1>
        <Body1>
          Public and private psychiatric facilities in Harris County — including Ch. 573 emergency
          detention acceptance, voluntary admission, Medicaid/Medicare status, and attorney access
          contacts. All information is an unverified draft and must be confirmed before professional use.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification Required.</Body1Strong> Hospital intake policies, bed availability,
          and insurance acceptance change frequently. Confirm all details with the facility before
          making a referral or advising a client. Ch. 573 emergency detention acceptance in particular
          must be confirmed — policies vary and can change without notice.
        </MessageBarBody>
      </MessageBar>

      <div className={styles.filters}>
        <Input
          className={styles.filterInput}
          placeholder="Search by hospital name or address…"
          value={search}
          onChange={(_, data) => setSearch(data.value)}
        />
        <Dropdown
          placeholder="Facility type"
          value={
            typeFilter === "all" ? "All types" :
            typeFilter === "public-psychiatric" ? "Public Psychiatric" :
            typeFilter === "private-psychiatric" ? "Private Psychiatric" :
            typeFilter === "general-with-psych" ? "General (Psych Unit)" : "Community / Crisis"
          }
          onOptionSelect={(_, data) => setTypeFilter(data.optionValue as HospitalTypeFilter)}
        >
          <Option value="all">All types</Option>
          <Option value="public-psychiatric">Public Psychiatric</Option>
          <Option value="private-psychiatric">Private Psychiatric</Option>
          <Option value="general-with-psych">General (Psych Unit)</Option>
          <Option value="community">Community / Crisis</Option>
        </Dropdown>
        <Dropdown
          placeholder="Accepts Ch. 573 ED"
          value={edFilter === "all" ? "All" : edFilter === "yes" ? "Accepts Ch. 573 ED" : "Does not accept Ch. 573 ED"}
          onOptionSelect={(_, data) => setEdFilter(data.optionValue as EDFilter)}
        >
          <Option value="all">All</Option>
          <Option value="yes">Accepts Ch. 573 ED</Option>
          <Option value="no">Does not accept Ch. 573 ED</Option>
        </Dropdown>
      </div>

      <Body1 style={{ color: tokens.colorNeutralForeground3 }}>
        Showing {filtered.length} of {HARRIS_HOSPITALS.length} facilities
      </Body1>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <Body1>No facilities match your search or filters.</Body1>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((h) => <HospitalCard key={h.id} h={h} />)}
        </div>
      )}
    </div>
  )
}

