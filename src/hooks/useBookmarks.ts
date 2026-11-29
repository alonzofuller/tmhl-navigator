import { useState, useEffect, useCallback } from "react"
import type { SearchResultKind } from "../data"

export interface Bookmark {
  id: string
  kind: SearchResultKind
  title: string
  subtitle: string
  addedAt: number
}

const STORAGE_KEY = "tmhl_bookmarks"

function loadBookmarks(): Bookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Bookmark[]) : []
  } catch {
    return []
  }
}

function saveBookmarks(bookmarks: Bookmark[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  } catch {
    // localStorage unavailable — private browsing or blocked
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => loadBookmarks())

  useEffect(() => {
    saveBookmarks(bookmarks)
  }, [bookmarks])

  const isBookmarked = useCallback(
    (id: string) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  )

  const addBookmark = useCallback((item: Omit<Bookmark, "addedAt">) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === item.id)) return prev
      return [{ ...item, addedAt: Date.now() }, ...prev]
    })
  }, [])

  const removeBookmark = useCallback((id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const toggleBookmark = useCallback(
    (item: Omit<Bookmark, "addedAt">) => {
      if (isBookmarked(item.id)) {
        removeBookmark(item.id)
      } else {
        addBookmark(item)
      }
    },
    [isBookmarked, addBookmark, removeBookmark]
  )

  const clearAllBookmarks = useCallback(() => setBookmarks([]), [])

  return { bookmarks, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearAllBookmarks }
}
