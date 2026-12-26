/**
 * The app was designed on an iPhone 15 Plus (430 x 932). These are the size of
 * its screen without the safe areas (59 at the top and 34 at the bottom).
 */
const DESIGN_WIDTH = 430;
const DESIGN_HEIGHT = 839;

/** How much wider than the design's proportions the content may become. */
const MAX_STRETCH = 1.15;

/**
 * Fits the design into a screen, keeping its proportions:
 * - `scale` multiplies every size in the design (1 on an iPhone 15 Plus).
 * - `contentWidth` fills phones, and keeps tablets from stretching the content.
 */
export const getLayout = (window, insets) => {
  const availableWidth = window.width - insets.left - insets.right;
  const availableHeight = window.height - insets.top - insets.bottom;

  const scale = Math.min(
    availableWidth / DESIGN_WIDTH,
    availableHeight / DESIGN_HEIGHT
  );

  return {
    scale,
    contentWidth: Math.min(availableWidth, DESIGN_WIDTH * scale * MAX_STRETCH),
  };
};
