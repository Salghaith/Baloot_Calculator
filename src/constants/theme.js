export const FONTS = {
  tajawalMedium: "Tajawal_500Medium",
  tajawalBold: "Tajawal_700Bold",
  changaRegular: "Changa_400Regular",
};

const LOGO = require("../../assets/aoun-logo.png");
const DESERT_LOGO = require("../../assets/aoun-logo-desert.png");

/**
 * Every theme defines its logo and the same colors:
 * - `primary` fills buttons, with `onPrimary` for the text on top of them.
 * - `accent` is for numbers and lines drawn on `background` or `surface`.
 * - `surface` is for panels, and `box` for the boxes inside them.
 */
export const THEMES = {
  classic: {
    logo: LOGO,
    isDark: false,
    primary: "#4A9292",
    onPrimary: "white",
    accent: "#4A9292",
    background: "white",
    surface: "#F2F7F7",
    box: "white",
    text: "black",
    mutedText: "#5F6F6F",
  },
  night: {
    logo: LOGO,
    isDark: true,
    primary: "#3A8080",
    onPrimary: "white",
    accent: "#7CCBCB",
    background: "#10181B",
    surface: "#1C282C",
    box: "#2B3B40",
    text: "#F1F6F6",
    mutedText: "#A3B5B8",
  },
  desert: {
    logo: DESERT_LOGO,
    isDark: false,
    primary: "#9A4A32",
    onPrimary: "white",
    accent: "#9A4A32",
    background: "#FFFAF1",
    surface: "#F6E8D2",
    box: "#FFFAF1",
    text: "#3A2418",
    mutedText: "#7A6353",
  },
};

/** Playing cards look the same in every theme. */
export const CARD_COLORS = {
  face: "white",
  border: "#C9D3D3",
  red: "#C62828",
  black: "#1B1B1B",
};
