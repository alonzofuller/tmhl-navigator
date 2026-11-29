import {
  createDarkTheme,
  createHighContrastTheme,
  createLightTheme,
  type BrandVariants,
} from "@fluentui/react-components"

// Legal Gold brand ramp for Fluent 2 theme generation
const tmhlBrand: BrandVariants = {
  10: "#0B1A2C",
  20: "#122236",
  30: "#1A2D47",
  40: "#233A5A",
  50: "#2D4870",
  60: "#3A5A88",
  70: "#4F72A0",
  80: "#6C8DB8",
  90: "#8DAACF",
  100: "#B4C8E3",
  110: "#C8A84E",
  120: "#D4AF6A",  // Legal Gold — primary brand
  130: "#DCB97C",
  140: "#E5C891",
  150: "#EDD8AA",
  160: "#F5EAD0",
}

export const tmhlLightTheme = {
  ...createLightTheme(tmhlBrand),
  fontFamilyBase: '"Segoe UI", system-ui, -apple-system, sans-serif',
}

export const tmhlDarkTheme = {
  ...createDarkTheme(tmhlBrand),
  fontFamilyBase: '"Segoe UI", system-ui, -apple-system, sans-serif',
}

export const tmhlHighContrastTheme = {
  ...createHighContrastTheme(),
  fontFamilyBase: '"Segoe UI", system-ui, -apple-system, sans-serif',
}
