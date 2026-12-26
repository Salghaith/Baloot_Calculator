import { useMemo } from "react";
import { PixelRatio, StyleSheet } from "react-native";

import { useSettings } from "../context/SettingsContext";
import useLayout from "../hooks/useLayout";

/** Shorter lines cut off the dots and hamzas of the Arabic fonts. */
const LINE_HEIGHT = 1.6;
const NUMBER_LINE_HEIGHT = 1.84;

/**
 * Like `StyleSheet.create`, but returns a hook whose styles follow the screen
 * size and the user's preferences. Write sizes as they are on an iPhone 15 Plus
 * and wrap them in `s`, or in `f` if they should also grow with the text size.
 * `text` sets a font and its size, and `numberText` does it for scores:
 *
 *   const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
 *     title: {
 *       ...text(FONTS.tajawalBold, 24),
 *       marginTop: s(8),
 *       color: colors.text,
 *     },
 *   }));
 */
const createResponsiveStyles = (getStyles) => () => {
  const { scale } = useLayout();
  const { colors, textScale, numberFont } = useSettings();

  return useMemo(() => {
    const s = (size) => PixelRatio.roundToNearestPixel(size * scale);
    const f = (size) => s(size * textScale);
    const text = (fontFamily, size) => ({
      fontFamily,
      fontSize: f(size),
      lineHeight: f(size * LINE_HEIGHT),
    });
    const numberText = (size) => ({
      fontFamily: numberFont,
      fontSize: f(size),
      lineHeight: f(size * NUMBER_LINE_HEIGHT),
    });
    return StyleSheet.create(getStyles({ s, f, text, numberText, colors }));
  }, [scale, textScale, numberFont, colors]);
};

export default createResponsiveStyles;
