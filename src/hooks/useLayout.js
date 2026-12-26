import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getLayout } from "../utils/layout";

/** Space kept below the content on devices without a home indicator. */
const MIN_BOTTOM_SPACE = 16;

/** Returns the layout of the current screen, updated whenever it resizes. */
const useLayout = () => {
  const window = useWindowDimensions();
  const safeArea = useSafeAreaInsets();
  const insets = {
    ...safeArea,
    bottom: Math.max(safeArea.bottom, MIN_BOTTOM_SPACE),
  };

  return { ...getLayout(window, insets), insets };
};

export default useLayout;
