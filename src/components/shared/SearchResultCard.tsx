import {
  Card,
  Button,
  Text,
  makeStyles,
  tokens,
  Tooltip,
} from "@fluentui/react-components"
import { Badge } from "./Badge"
import {
  BookmarkRegular,
  BookmarkFilled,
  DocumentTextRegular,
  ScalesRegular,
  PersonRegular,
  ClipboardTextEditRegular,
} from "@fluentui/react-icons"
import type { SearchItem } from "../../data"
import { useBookmarks } from "../../hooks/useBookmarks"
import { ReviewStatusBadge } from "./ReviewStatusBadge"
import type { ReviewStatus } from "../../types"
import { Link } from "react-router-dom"
import { pathForSearchItem } from "../../data/routes"

const useStyles = makeStyles({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
    position: "relative",
    cursor: "pointer",
    ":hover": { boxShadow: tokens.shadow8 },
    "& button": { position: "relative", zIndex: 1 },
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
  title: {
    fontWeight: tokens.fontWeightSemibold,
    flexGrow: 1,
    marginRight: "auto",
  },
  titleLink: {
    color: tokens.colorNeutralForeground1,
    textDecoration: "none",
    fontSize: tokens.fontSizeBase400,
    "::after": { content: '""', position: "absolute", inset: 0 },
    ":hover": { color: "var(--tmhl-gold)", textDecoration: "underline" },
  },
  subtitle: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  description: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  kindBadge: {
    flexShrink: 0,
  },
})

const KIND_ICON: Record<SearchItem["kind"], React.FC<{ style?: React.CSSProperties }>> = {
  procedure: ClipboardTextEditRegular,
  statute: ScalesRegular,
  template: DocumentTextRegular,
  contact: PersonRegular,
}

const KIND_COLOR: Record<SearchItem["kind"], "brand" | "success" | "informative" | "subtle"> = {
  procedure: "brand",
  statute: "success",
  template: "informative",
  contact: "subtle",
}

interface Props {
  item: SearchItem
}

export function SearchResultCard({ item }: Props) {
  const styles = useStyles()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(item.id)
  const Icon = KIND_ICON[item.kind]

  return (
    <Card className={styles.card} role="article" aria-label={item.title}>
      <div className={styles.row}>
        <Icon style={{ color: "var(--tmhl-gold)", flexShrink: 0 }} />
        <Link to={pathForSearchItem(item)} className={`${styles.title} ${styles.titleLink}`}>
          {item.title}
        </Link>
        <Badge className={styles.kindBadge} appearance="tint" color={KIND_COLOR[item.kind]}>
          {item.kind}
        </Badge>
        <ReviewStatusBadge status={item.reviewStatus as ReviewStatus} />
        <Tooltip content={bookmarked ? "Remove bookmark" : "Bookmark"} relationship="label">
          <Button
            icon={bookmarked ? <BookmarkFilled style={{ color: "var(--tmhl-gold)" }} /> : <BookmarkRegular />}
            appearance="subtle"
            size="small"
            onClick={() =>
              toggleBookmark({ id: item.id, kind: item.kind, title: item.title, subtitle: item.subtitle })
            }
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
          />
        </Tooltip>
      </div>
      <Text className={styles.subtitle}>{item.subtitle}</Text>
      <Text className={styles.description}>{item.description}</Text>
      {item.tags.length > 0 && (
        <div className={styles.row}>
          {item.tags.slice(0, 6).map((tag) => (
            <Badge key={tag} appearance="outline" size="small">{tag}</Badge>
          ))}
        </div>
      )}
    </Card>
  )
}
