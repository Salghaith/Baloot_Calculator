import { StyleSheet, View } from "react-native";

import { COLORS } from "../constants/theme";
import useLayout from "../hooks/useLayout";

/** Keeps a screen's content centered and inside the device's safe areas. */
const Screen = ({ children }) => {
  const { contentWidth, insets } = useLayout();

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <View style={[styles.content, { width: contentWidth }]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    alignItems: "center",
  },
});

export default Screen;
