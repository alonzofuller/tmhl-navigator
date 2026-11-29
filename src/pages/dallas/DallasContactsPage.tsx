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
  PhoneRegular,
  LocationRegular,
  GlobeRegular,
  PersonRegular,
  ClockRegular,
} from "@fluentui/react-icons"
import { useState, useMemo } from "react"
import { DALLAS_CONTACTS, type DallasContact } from "../../data/dallas"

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
  filterInput: {
    minWidth: "240px",
    flexGrow: 1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: tokens.spacingVerticalM,
  },
  contactCard: {
    borderLeft: `4px solid var(--tmhl-gold)`,
  },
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
  purposeText: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    marginBottom: tokens.spacingVerticalXS,
  },
  unverifiedNote: {
    color: tokens.colorPaletteRedForeground1,
    fontSize: tokens.fontSizeBase100,
    marginTop: tokens.spacingVerticalXS,
  },
  verifiedNote: {
    color: tokens.colorPaletteGreenForeground1,
    fontSize: tokens.fontSizeBase100,
    marginTop: tokens.spacingVerticalXS,
  },
  emptyState: {
    textAlign: "center",
    padding: `${tokens.spacingVerticalXXL} 0`,
    color: tokens.colorNeutralForeground3,
  },
})

type VerificationFilter = "all" | "verified-public" | "unverified-draft"

function ContactCard({ c }: { c: DallasContact }) {
  const styles = useStyles()
  return (
    <Card className={styles.contactCard}>
      <CardHeader
        image={<PersonRegular />}
        header={<Body1Strong>{c.organization}</Body1Strong>}
        description={
          <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
            <Badge appearance="tint" size="small">{c.department}</Badge>
            {c.verificationStatus === "verified-public" && (
              <Badge appearance="tint" color="success" size="small">Verified</Badge>
            )}
          </div>
        }
      />
      <div className={styles.cardBody}>
        <div className={styles.purposeText}>{c.purpose}</div>
        {c.phone && (
          <div className={styles.contactLine}>
            <PhoneRegular style={{ flexShrink: 0, marginTop: "1px" }} />
            <span>{c.phone}</span>
          </div>
        )}
        {c.fax && (
          <div className={styles.contactLine}>
            <span>Fax: {c.fax}</span>
          </div>
        )}
        {c.address && (
          <div className={styles.contactLine}>
            <LocationRegular style={{ flexShrink: 0, marginTop: "1px" }} />
            <span>{c.address}</span>
          </div>
        )}
        {c.hours && (
          <div className={styles.contactLine}>
            <ClockRegular style={{ flexShrink: 0, marginTop: "1px" }} />
            <span>{c.hours}</span>
          </div>
        )}
        {c.officialUrl && (
          <div className={styles.contactLine}>
            <GlobeRegular style={{ flexShrink: 0, marginTop: "1px" }} />
            <a href={c.officialUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--tmhl-gold)" }}>
              Official Website
            </a>
          </div>
        )}
        {c.notes && (
          <div className={styles.purposeText} style={{ fontStyle: "italic" }}>
            {c.notes}
          </div>
        )}
        {c.verificationStatus === "unverified-draft" && (
          <div className={styles.unverifiedNote}>
            ⚠ Unverified draft — confirm all details before professional use
          </div>
        )}
        {c.verificationStatus === "verified-public" && (
          <div className={styles.verifiedNote}>
            ✓ Verified from official public source
          </div>
        )}
      </div>
    </Card>
  )
}

export default function DallasContactsPage() {
  const styles = useStyles()
  const [search, setSearch] = useState("")
  const [verFilter, setVerFilter] = useState<VerificationFilter>("all")

  const filtered = useMemo(() => {
    let list = DALLAS_CONTACTS
    if (verFilter !== "all") {
      list = list.filter((c) => c.verificationStatus === verFilter)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (c) =>
          c.organization.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q) ||
          c.purpose.toLowerCase().includes(q) ||
          (c.notes ?? "").toLowerCase().includes(q)
      )
    }
    return list
  }, [search, verFilter])

  return (
    <div className={styles.page}>
      <div>
        <div className={styles.badgeRow}>
          <Badge appearance="filled" color="brand">Dallas County</Badge>
          <Badge appearance="outline">Directory</Badge>
          <Badge appearance="outline" color="danger">DRAFT — Verify All Contacts</Badge>
        </div>
        <Title1>Dallas County Directory</Title1>
        <Body1>
          Courts, agencies, treatment providers, and professional contacts for Dallas County mental
          health law practice. All contact information is an unverified draft unless marked otherwise.
          Verify phone numbers, addresses, and hours before professional use. Never invent contact details.
        </Body1>
      </div>

      <MessageBar intent="warning">
        <MessageBarBody>
          <Body1Strong>Verification Required.</Body1Strong> Phone numbers, addresses, and hours below
          are sourced from public websites and have not been independently confirmed. Confirm all
          details before calling, appearing, or advising clients. Contact information changes frequently.
        </MessageBarBody>
      </MessageBar>

      <div className={styles.filters}>
        <Input
          className={styles.filterInput}
          placeholder="Search by organization, department, or purpose…"
          value={search}
          onChange={(_, data) => setSearch(data.value)}
        />
        <Dropdown
          placeholder="Verification status"
          value={verFilter === "all" ? "All" : verFilter === "verified-public" ? "Verified" : "Unverified draft"}
          onOptionSelect={(_, data) => setVerFilter(data.optionValue as VerificationFilter)}
        >
          <Option value="all">All</Option>
          <Option value="verified-public">Verified</Option>
          <Option value="unverified-draft">Unverified draft</Option>
        </Dropdown>
      </div>

      <div>
        <Body1 style={{ color: tokens.colorNeutralForeground3 }}>
          Showing {filtered.length} of {DALLAS_CONTACTS.length} contacts
        </Body1>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <Body1>No contacts match your search. Try different search terms or clear the filter.</Body1>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((c) => (
            <ContactCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  )
}

