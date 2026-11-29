import {
  createDarkTheme,
  createHighContrastTheme,
  createLightTheme,
  type BrandVariants,
  type Theme,
} from "@fluentui/react-components"

const fontFamilyBase = '"Segoe UI", system-ui, -apple-system, sans-serif'

// Oxford navy — buttons, links and selection in light mode
const navyRamp: BrandVariants = {
  10: "#050A12",
  20: "#0A1220",
  30: "#0F1A2D",
  40: "#13213A",
  50: "#172846",
  60: "#1A2F52",
  70: "#1C3459",
  80: "#1F3A5F",
  90: "#33506F",
  100: "#4A6682",
  110: "#637C95",
  120: "#7E94A9",
  130: "#9AACBE",
  140: "#B7C5D3",
  150: "#D4DDE7",
  160: "#EEF2F6",
}

// Champagne gold — buttons, links and selection in dark mode
const champagneRamp: BrandVariants = {
  10: "#1A1409",
  20: "#2A2112",
  30: "#3B2E19",
  40: "#4D3C21",
  50: "#6A5330",
  60: "#A3844F",
  70: "#C2A166",
  80: "#CBAE77",
  90: "#D1B680",
  100: "#D6BC86",
  110: "#DCC595",
  120: "#E2CEA5",
  130: "#E8D8B6",
  140: "#EEE2C8",
  150: "#F4ECDA",
  160: "#FAF6EC",
}

export const tmhlLightTheme: Theme = {
  ...createLightTheme(navyRamp),
  fontFamilyBase,
  colorNeutralBackground1: "#FFFFFF",
  colorNeutralBackground1Hover: "#F7F6F2",
  colorNeutralBackground1Pressed: "#EFEDE8",
  colorNeutralBackground2: "#F6F5F2",
  colorNeutralBackground2Hover: "#EFEDE8",
  colorNeutralBackground3: "#F1EFEA",
  colorNeutralBackground4: "#EBE8E2",
  colorNeutralForeground1: "#1C2230",
  colorNeutralForeground2: "#4B5363",
  colorNeutralForeground3: "#6E7584",
  colorNeutralStroke1: "#D9D6CE",
  colorNeutralStroke2: "#E5E2DA",
  colorNeutralStroke3: "#EEECE6",
  colorBrandBackground2: "#EEF2F6",
}

export const tmhlDarkTheme: Theme = {
  ...createDarkTheme(champagneRamp),
  fontFamilyBase,
  colorNeutralBackground1: "#1B2535",
  colorNeutralBackground1Hover: "#223046",
  colorNeutralBackground1Pressed: "#283750",
  colorNeutralBackground2: "#141C29",
  colorNeutralBackground2Hover: "#1B2535",
  colorNeutralBackground3: "#202B3D",
  colorNeutralBackground4: "#253246",
  colorNeutralBackground5: "#2A384F",
  colorNeutralBackground6: "#303F58",
  colorNeutralForeground1: "#F1F5FA",
  colorNeutralForeground2: "#BFD3E8",
  colorNeutralForeground3: "#93A9C2",
  colorNeutralForeground4: "#73889F",
  colorNeutralForegroundOnBrand: "#141C29",
  colorNeutralStroke1: "#3A4B64",
  colorNeutralStroke2: "#2C3B52",
  colorNeutralStroke3: "#243247",
  colorBrandBackground2: "#24324A",
  colorBrandForeground1: "#DCC496",
  colorBrandForegroundLink: "#DCC496",
  colorBrandForegroundLinkHover: "#E8D5AE",
  colorSubtleBackgroundHover: "#223046",
  colorSubtleBackgroundPressed: "#283750",
}

export const tmhlHighContrastTheme: Theme = {
  ...createHighContrastTheme(),
  fontFamilyBase,
}
