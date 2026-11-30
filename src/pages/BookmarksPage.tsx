import {
  Text,
  Button,
  Card,
  makeStyles,
  tokens,
  Divider,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogBody,
} from "@fluentui/react-components"
import { Badge } from "../components/shared/Badge"
import {
  BookmarkFilled,
  BookmarkRegular,
  DeleteRegular,
  ClipboardTextEditRegular,
  ScalesRegular,
  PersonRegular,
  DocumentTextRegular,
} from "@fluentui/react-icons"
import { useBookmarks, type Bookmark } from "../hooks/useBookmarks"
import { ALL_SEARCH_ITEMS, type SearchResultKind } from "../data"
import { pathForSearchItem } from "../data/routes"
import { Link } from "react-router-dom"

function bookmarkPath(id: string) {
  const item = ALL_SEARCH_ITEMS.find((i) => i.id === id)
  return item ? pathForSearchItem(item) : "/search"
}

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalL,
    maxWidth: "100%",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    flexWrap: "wrap",
    gap: tokens.spacingHorizontalM,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalM,
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    padding: tokens.spacingHorizontalL,
    flexWrap: "wrap",
  },
  cardBody: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    gap: tokens.spacingVerticalXS,
    minWidth: 0,
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalXXL,
    color: tokens.colorNeutralForeground3,
  },
  timestamp: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground4,
  },
})

const KIND_ICON: Record<SearchResultKind, React.FC<{ style?: React.CSSProperties }>> = {
  procedure: ClipboardTextEditRegular,
  statute: ScalesRegular,
  template: DocumentTextRegular,
  contact: PersonRegular,
}

const KIND_COLOR: Record<SearchResultKind, "brand" | "success" | "informative" | "subtle"> = {
  procedure: "brand",
  statute: "success",
  template: "informative",
  contact: "subtle",
}

function BookmarkCard({ bookmark, onRemove }: { bookmark: Bookmark; onRemove: (id: string) => void }) {
  const styles = useStyles()
  const Icon = KIND_ICON[bookmark.kind] ?? BookmarkRegular
  const added = new Date(bookmark.addedAt).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  })

  return (
    <Card className={styles.card} role="article" aria-label={bookmark.title}>
      <Icon style={{ color: "var(--tmhl-gold)", flexShrink: 0 }} />
      <div className={styles.cardBody}>
        <div className={styles.row}>
          <Link
            to={bookmarkPath(bookmark.id)}
            style={{ flexGrow: 1, fontWeight: 600, color: "inherit", textDecoration: "underline", textDecorationColor: "var(--tmhl-gold)" }}
          >
            {bookmark.title}
          </Link>
          <Badge appearance="tint" color={KIND_COLOR[bookmark.kind]} size="small">{bookmark.kind}</Badge>
        </div>
        <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>{bookmark.subtitle}</Text>
        <Text className={styles.timestamp}>Added {added}</Text>
      </div>
      <Button
        appearance="subtle"
        icon={<DeleteRegular />}
        size="small"
        onClick={() => onRemove(bookmark.id)}
        aria-label={`Remove bookmark for ${bookmark.title}`}
      />
    </Card>
  )
}

export function BookmarksPage() {
  const styles = useStyles()
  const { bookmarks, removeBookmark, clearAllBookmarks } = useBookmarks()

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <Text as="h1" size={700} weight="semibold">Bookmarks</Text>
          <Text as="p" size={300} style={{ color: tokens.colorNeutralForeground3 }}>
            Your saved procedures, statutes, templates, and contacts.
          </Text>
        </div>
        {bookmarks.length > 0 && (
          <Dialog>
            <DialogTrigger disableButtonEnhancement>
              <Button appearance="subtle" icon={<DeleteRegular />} size="small">
                Clear all
              </Button>
            </DialogTrigger>
            <DialogSurface>
              <DialogBody>
                <DialogTitle>Clear all bookmarks?</DialogTitle>
                <DialogContent>
                  This will permanently remove all {bookmarks.length} saved bookmark{bookmarks.length !== 1 ? "s" : ""}.
                </DialogContent>
                <DialogActions>
                  <DialogTrigger disableButtonEnhancement>
                    <Button appearance="secondary">Cancel</Button>
                  </DialogTrigger>
                  <DialogTrigger disableButtonEnhancement>
                    <Button
                      appearance="primary"
                      onClick={clearAllBookmarks}
                    >
                      Clear all
                    </Button>
                  </DialogTrigger>
                </DialogActions>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        )}
      </div>

      <Divider />

      {bookmarks.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <BookmarkFilled style={{ fontSize: "48px", opacity: 0.3 }} />
          <Text size={500} weight="semibold">No bookmarks yet</Text>
          <Text size={300}>
            Use the bookmark icon on any procedure, statute, template, or contact to save it here.
          </Text>
        </div>
      ) : (
        <>
          <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
            {bookmarks.length} saved item{bookmarks.length !== 1 ? "s" : ""}
          </Text>
          <div className={styles.list} role="list" aria-label="Bookmarks">
            {bookmarks.map((b) => (
              <div key={b.id} role="listitem">
                <BookmarkCard bookmark={b} onRemove={removeBookmark} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

