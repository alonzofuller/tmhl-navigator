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
  OpenRegular,
} from "@fluentui/react-icons"
import type { Statute } from "../../types"
import { useBookmarks } from "../../hooks/useBookmarks"
import { ReviewStatusBadge } from "./ReviewStatusBadge"

const useStyles = makeStyles({
  card: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalS,
    padding: tokens.spacingHorizontalL,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
  citation: {
    fontWeight: tokens.fontWeightSemibold,
    flexGrow: 1,
  },
  summary: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
})

export function StatuteCard({ statute }: { statute: Statute }) {
  const styles = useStyles()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(statute.id)

  return (
    <Card className={styles.card} role="article" aria-label={statute.citation}>
      <div className={styles.row}>
        <Text className={styles.citation}>{statute.citation}</Text>
        <Badge appearance="tint" color="success">{statute.domain}</Badge>
        <ReviewStatusBadge status={statute.reviewStatus} />
        <Tooltip content={bookmarked ? "Remove bookmark" : "Bookmark"} relationship="label">
          <Button
            icon={bookmarked ? <BookmarkFilled style={{ color: "var(--tmhl-gold)" }} /> : <BookmarkRegular />}
            appearance="subtle"
            size="small"
            onClick={() =>
              toggleBookmark({
                id: statute.id,
                kind: "statute",
                title: `${statute.citation} — ${statute.shortTitle}`,
                subtitle: `Statute · ${statute.domain}`,
              })
            }
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark"}
          />
        </Tooltip>
        {statute.officialUrl && (
          <Tooltip content="View official text (external)" relationship="label">
            <Button
              as="a"
              href={statute.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<OpenRegular />}
              appearance="subtle"
              size="small"
              aria-label="View official statute text"
            />
          </Tooltip>
        )}
      </div>
      <Text weight="semibold" size={300}>{statute.shortTitle}</Text>
      <Text className={styles.summary}>{statute.plainLanguageSummary}</Text>
      {statute.relatedStatuteIds.length > 0 && (
        <div className={styles.row}>
          <Text size={100} style={{ color: tokens.colorNeutralForeground3 }}>Related:</Text>
          {statute.relatedStatuteIds.slice(0, 4).map((id) => (
            <Badge key={id} appearance="outline" size="small">{id.replace("STAT-", "")}</Badge>
          ))}
        </div>
      )}
    </Card>
  )
}
