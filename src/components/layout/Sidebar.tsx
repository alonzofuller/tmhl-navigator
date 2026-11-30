import {
  makeStyles,
  mergeClasses,
  Text,
  tokens,
  Tooltip,
} from "@fluentui/react-components"
import {
  AppsListDetail24Regular,
  BookGlobe24Regular,
  Briefcase24Regular,
  Building24Regular,
  Document24Regular,
  Home24Regular,
  Map24Regular,
  People24Regular,
  Search24Regular,
  Bookmark24Regular,
  Scales24Regular,
  Timer24Regular,
  HatGraduation24Regular,
} from "@fluentui/react-icons"
import { NavLink, useLocation } from "react-router-dom"
import { tmhlTokens } from "../../theme/tokens"

interface SidebarProps {
  collapsed: boolean
}

interface NavItemDef {
  label: string
  path: string
  end?: boolean
  icon: React.ReactElement
  subItems?: Array<{ label: string; path: string }>
}

interface NavGroupDef {
  id: string
  label: string
  items: NavItemDef[]
}

const NAV_GROUPS: NavGroupDef[] = [
  {
    id: "general",
    label: "General",
    items: [
      { label: "Dashboard", path: "/", end: true, icon: <Home24Regular /> },
      { label: "Start Here", path: "/learn", icon: <HatGraduation24Regular /> },
      { label: "Search", path: "/search", icon: <Search24Regular /> },
      { label: "Bookmarks", path: "/bookmarks", icon: <Bookmark24Regular /> },
      { label: "Navigator", path: "/navigator", icon: <Map24Regular /> },
      { label: "Deadlines", path: "/deadlines", icon: <Timer24Regular /> },
    ],
  },
  {
    id: "jurisdiction-centers",
    label: "Jurisdiction Centers",
    items: [
      {
        label: "Dallas County",
        path: "/dallas",
        icon: <Building24Regular />,
        subItems: [
          { label: "Courts", path: "/dallas/courts" },
          { label: "Crisis Services", path: "/dallas/crisis" },
          { label: "SET Program", path: "/dallas/set" },
          { label: "Diversion & Bonds", path: "/dallas/diversion" },
          { label: "Contacts Directory", path: "/dallas/contacts" },
          { label: "Local Procedures", path: "/dallas/procedures" },
        ],
      },
      {
        label: "Harris County",
        path: "/harris",
        icon: <Building24Regular />,
        subItems: [
          { label: "Courts", path: "/harris/courts" },
          { label: "HCPC & Facilities", path: "/harris/hcpc" },
          { label: "Warrant & OPC Packet", path: "/harris/warrants" },
          { label: "Hearings & Docket", path: "/harris/hearings" },
          { label: "Contacts Directory", path: "/harris/contacts" },
          { label: "Hospital Directory", path: "/harris/hospitals" },
        ],
      },
      {
        label: "Statewide Texas",
        path: "/statewide",
        icon: <BookGlobe24Regular />,
        subItems: [
          { label: "County Directory", path: "/statewide/counties" },
          { label: "Tarrant County", path: "/statewide/tarrant" },
        ],
      },
    ],
  },
  {
    id: "mental-health-law",
    label: "Mental Health Law",
    items: [
      {
        label: "Civil Commitment",
        path: "/civil",
        icon: <Scales24Regular />,
        subItems: [
          { label: "Voluntary Admission", path: "/civil/voluntary-admission" },
          { label: "Emergency Detention", path: "/civil/emergency-detention" },
          { label: "Involuntary Commitment", path: "/civil/involuntary-commitment" },
          { label: "Warrants", path: "/civil/warrants" },
          { label: "OPC", path: "/civil/opc" },
          { label: "Hearings", path: "/civil/hearings" },
          { label: "Medication", path: "/civil/medication" },
          { label: "Discharge & Release", path: "/civil/discharge" },
          { label: "Extended Services", path: "/civil/extended" },
        ],
      },
      {
        label: "Criminal MH",
        path: "/criminal",
        icon: <Scales24Regular />,
        subItems: [
          { label: "Competency (Art. 46B)", path: "/criminal/competency" },
          { label: "Insanity & NGRI (Art. 46C)", path: "/criminal/insanity" },
          { label: "MH Bonds", path: "/criminal/bonds" },
          { label: "Criminal Medication", path: "/criminal/medication" },
          { label: "Diversion & PTI", path: "/criminal/diversion" },
          { label: "Assessment", path: "/criminal/assessment" },
        ],
      },
      { label: "Diversion & Bonds", path: "/criminal/diversion", icon: <People24Regular /> },
      { label: "Patient Rights", path: "/rights", icon: <People24Regular /> },
      { label: "Statutes", path: "/statutes", icon: <AppsListDetail24Regular /> },
    ],
  },
  {
    id: "attorney-practice-tools",
    label: "Attorney Practice Tools",
    items: [
      {
        label: "Attorney Access",
        path: "/attorney",
        icon: <Briefcase24Regular />,
        subItems: [
          { label: "Unknown Patient ID", path: "/attorney/unknown-patient-id" },
          { label: "Unknown Cause Number", path: "/attorney/unknown-cause-number" },
          { label: "Appointed Counsel", path: "/attorney/appointed-counsel-assigned" },
          { label: "Hospital Cites HIPAA", path: "/attorney/hospital-cites-hipaa" },
          { label: "Patient Cannot Sign", path: "/attorney/patient-cannot-sign" },
          { label: "Unable to Communicate", path: "/attorney/unable-to-communicate" },
          { label: "Representation & Substitution", path: "/attorney/representation" },
          { label: "Patient ID & Cause No.", path: "/attorney/patient-id" },
          { label: "HIPAA & Confidentiality", path: "/attorney/hipaa" },
          { label: "Records Access", path: "/attorney/records" },
          { label: "Rights & Advocacy", path: "/attorney/rights" },
        ],
      },
      {
        label: "Forms & Documents",
        path: "/documents",
        icon: <Document24Regular />,
        subItems: [
          { label: "Civil Commitment", path: "/documents?cat=Civil+Commitment" },
          { label: "Criminal MH", path: "/documents?cat=Criminal+MH" },
          { label: "Attorney Access", path: "/documents?cat=Attorney+Access" },
          { label: "Checklists & Reference", path: "/documents?cat=Checklists+%26+Reference" },
        ],
      },
    ],
  },
  {
    id: "professional-resources",
    label: "Professional Resources",
    items: [
      { label: "County Directory", path: "/statewide/counties", icon: <People24Regular /> },
    ],
  },
]

const useStyles = makeStyles({
  sidebar: {
    display: "flex",
    flexDirection: "column",
    width: "240px",
    minWidth: "240px",
    height: "100%",
    overflowY: "auto",
    overflowX: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    paddingTop: tokens.spacingVerticalS,
    paddingBottom: tokens.spacingVerticalXL,
    // Smooth collapse
    transition: "width 0.2s ease, min-width 0.2s ease",
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  },
  collapsed: {
    width: "52px",
    minWidth: "52px",
  },
  group: {
    paddingBottom: tokens.spacingVerticalS,
    // top border except first group
    "& + &": {
      borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
      paddingTop: tokens.spacingVerticalS,
      marginTop: tokens.spacingVerticalXS,
    },
  },
  groupLabel: {
    display: "block",
    paddingTop: tokens.spacingVerticalXS,
    paddingBottom: tokens.spacingVerticalXXS,
    paddingLeft: tokens.spacingHorizontalL,
    paddingRight: tokens.spacingHorizontalM,
    color: "var(--tmhl-gold)",
    fontSize: "11px",
    fontWeight: tokens.fontWeightBold,
    textTransform: "uppercase",
    letterSpacing: "0.09em",
    whiteSpace: "nowrap",
    overflow: "hidden",
    userSelect: "none",
  },
  itemWrap: {
    paddingLeft: tokens.spacingHorizontalXS,
    paddingRight: tokens.spacingHorizontalXS,
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    padding: `7px ${tokens.spacingHorizontalS}`,
    marginBottom: "2px",
    color: tokens.colorNeutralForeground1,
    textDecoration: "none",
    borderRadius: tokens.borderRadiusMedium,
    fontSize: tokens.fontSizeBase300,
    fontWeight: tokens.fontWeightSemibold,
    whiteSpace: "nowrap",
    overflow: "hidden",
    minHeight: "36px",
    position: "relative",
    ":hover": {
      backgroundColor: "rgba(201, 169, 110, 0.22)",
      color: "var(--tmhl-gold)",
    },
    ":focus-visible": {
      outline: `2px solid ${tmhlTokens.colorLegalGold}`,
      outlineOffset: "-1px",
    },
  },
  navItemActive: {
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
    fontWeight: tokens.fontWeightSemibold,
    // Gold left indicator bar
    "::before": {
      content: '""',
      position: "absolute",
      left: 0,
      top: "6px",
      bottom: "6px",
      width: "3px",
      backgroundColor: tmhlTokens.colorLegalGold,
      borderRadius: "0 2px 2px 0",
    },
  },
  iconWrap: {
    flexShrink: 0,
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: tmhlTokens.colorLegalGold,
  },
  iconWrapActive: {
    color: tmhlTokens.colorLegalGold,
  },
  itemLabel: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    flex: 1,
  },
  // Collapsed: center icons
  collapsedItem: {
    justifyContent: "center",
    padding: "7px 0",
  },
  subItem: {
    display: "flex",
    alignItems: "center",
    padding: `5px ${tokens.spacingHorizontalS}`,
    paddingLeft: "36px",
    marginBottom: "1px",
    color: tokens.colorNeutralForeground2,
    textDecoration: "none",
    borderRadius: tokens.borderRadiusMedium,
    fontSize: tokens.fontSizeBase200,
    whiteSpace: "nowrap",
    overflow: "hidden",
    minHeight: "30px",
    ":hover": {
      backgroundColor: "rgba(201, 169, 110, 0.18)",
      color: "var(--tmhl-gold)",
    },
    ":focus-visible": {
      outline: `2px solid ${tmhlTokens.colorLegalGold}`,
      outlineOffset: "-1px",
    },
  },
  subItemActive: {
    color: tokens.colorBrandForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },
})

function NavItemLink({
  item,
  collapsed,
  styles,
}: {
  item: NavItemDef
  collapsed: boolean
  styles: ReturnType<typeof useStyles>
}) {
  const link = (
    <NavLink
      to={item.path}
      end={item.end}
      className={({ isActive }) =>
        mergeClasses(
          styles.navItem,
          isActive && styles.navItemActive,
          collapsed && styles.collapsedItem,
        )
      }
      aria-label={collapsed ? item.label : undefined}
    >
      {({ isActive }) => (
        <>
          <span
            className={mergeClasses(styles.iconWrap, isActive && styles.iconWrapActive)}
            aria-hidden="true"
          >
            {item.icon}
          </span>
          {!collapsed && (
            <span className={styles.itemLabel}>{item.label}</span>
          )}
        </>
      )}
    </NavLink>
  )

  if (collapsed) {
    return (
      <Tooltip content={item.label} relationship="label" positioning="after">
        {link}
      </Tooltip>
    )
  }
  return link
}

export function Sidebar({ collapsed }: SidebarProps) {
  const styles = useStyles()
  const location = useLocation()

  return (
    <nav
      id="sidebar-nav"
      className={mergeClasses(styles.sidebar, collapsed && styles.collapsed)}
      aria-label="Main navigation"
    >
      {NAV_GROUPS.map((group, i) => (
        <div
          key={group.id}
          className={styles.group}
          role="group"
          aria-labelledby={`nav-group-${group.id}`}
        >
          {!collapsed && (
            <Text
              id={`nav-group-${group.id}`}
              as="span"
              className={styles.groupLabel}
            >
              {group.label}
            </Text>
          )}
          {collapsed && i === 0 && (
            // Screen-reader group labels still present when collapsed
            <span id={`nav-group-${group.id}`} className="sr-only">
              {group.label}
            </span>
          )}
          <div className={styles.itemWrap}>
            {group.items.map((item) => {
              const isParentActive = location.pathname.startsWith(item.path + "/") || location.pathname === item.path
              return (
                <div key={item.path}>
                  <NavItemLink item={item} collapsed={collapsed} styles={styles} />
                  {!collapsed && item.subItems && isParentActive && (
                    <div>
                      {item.subItems.map((sub) => (
                        <NavLink
                          key={sub.path}
                          to={sub.path}
                          className={({ isActive }) =>
                            mergeClasses(styles.subItem, isActive && styles.subItemActive)
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </nav>
  )
}
