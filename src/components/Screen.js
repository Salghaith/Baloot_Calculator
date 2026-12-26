import { StatusBar, StyleSheet, View } from "react-native";

import { useSettings } from "../context/SettingsContext";
import useLayout from "../hooks/useLayout";

/** Keeps a screen's content centered and inside the device's safe areas. */
const Screen = ({ children }) => {
  const { contentWidth, insets } = useLayout();
  const { colors } = useSettings();

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <StatusBar barStyle={colors.isDark ? "light-content" : "dark-content"} />
      <View style={[styles.content, { width: contentWidth }]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
  },
});

export default Screen;
