// TMHL Navigator brand tokens — Fluent 2 layer
// Legal Gold, Slate Silver, Midnight Navy

export const tmhlTokens = {
  // Brand palette
  colorLegalGold: "#D4AF6A",
  colorSlatesilver: "#B9C5D3",
  colorMidnightNavy: "#0B1A2C",
  colorCharcoal: "#242424",
  colorFluentGray: "#F5F5F5",
  colorWhite: "#FFFFFF",

  // Semantic aliases
  colorBrandPrimary: "#D4AF6A",    // Legal Gold
  colorBrandSecondary: "#B9C5D3",  // Slate Silver
  colorBrandBackground: "#0B1A2C", // Midnight Navy — dark surfaces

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
