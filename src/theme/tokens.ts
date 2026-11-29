// TMHL Navigator brand tokens — Fluent 2 layer
// Legal Gold, Slate Silver, Midnight Navy

export const tmhlTokens = {
  // Brand palette
  // Theme-aware values resolve from CSS variables in index.css
  colorLegalGold: "var(--tmhl-gold)",
  colorGoldBright: "var(--tmhl-gold-bright)",
  colorSlatesilver: "var(--tmhl-header-muted)",
  colorMidnightNavy: "var(--tmhl-header)",
  colorHeaderBorder: "var(--tmhl-header-border)",
  colorHero: "var(--tmhl-hero)",
  colorHeroBorder: "var(--tmhl-hero-border)",
  colorCharcoal: "#242424",
  colorFluentGray: "#F5F5F5",
  colorWhite: "#FFFFFF",

  // Fixed brand references (swatches, print)
  colorOxfordNavy: "#1B2A41",
  colorChampagneGold: "#C9A96E",
  colorGraphite: "#14171C",

  // Text
  colorTextPrimary: "#242424",
  colorTextOnDark: "#FFFFFF",
  colorTextSubtle: "#6E6E6E",

  // Status / review
  colorReviewedBg: "#DFF6DD",
  colorReviewedText: "#107C10",
  colorDraftBg: "#FFF4CE",
  colorDraftText: "#835B00",
  colorPendingBg: "#F3F2F1",
  colorPendingText: "#605E5C",
  colorStubBg: "#EDEBE9",
  colorStubText: "#A19F9D",

  fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
} as const

export type TmhlTokenKey = keyof typeof tmhlTokens
