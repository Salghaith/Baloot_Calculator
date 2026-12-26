import { useMemo } from "react";
import { PixelRatio, StyleSheet } from "react-native";

import useLayout from "../hooks/useLayout";

/**
 * Like `StyleSheet.create`, but returns a hook whose sizes fit the screen.
 * Write sizes as they are on an iPhone 15 Plus and wrap them in `s`:
 *
 *   const useStyles = createResponsiveStyles((s) => ({
 *     title: { fontSize: s(24) },
 *   }));
 */
const createResponsiveStyles = (getStyles) => () => {
  const { scale } = useLayout();

  return useMemo(() => {
    const s = (size) => PixelRatio.roundToNearestPixel(size * scale);
    return StyleSheet.create(getStyles(s));
  }, [scale]);
};

export default createResponsiveStyles;
