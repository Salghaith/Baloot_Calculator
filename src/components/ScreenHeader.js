import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

import { COMMON_STRINGS } from "../constants/strings";
import { FONTS } from "../constants/theme";
import createResponsiveStyles from "../utils/createResponsiveStyles";

/** A screen's title, with a button to go back. */
const ScreenHeader = ({ title }) => {
  const styles = useStyles();
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.side}
        onPress={navigation.goBack}
        accessibilityRole="button"
        accessibilityLabel={COMMON_STRINGS.back}
      >
        <MaterialCommunityIcons name="chevron-left" style={styles.icon} />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.side} />
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  header: {
    width: "94%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: s(8),
    marginBottom: s(12),
  },
  side: {
    width: s(48),
    height: s(48),
    justifyContent: "center",
  },
  icon: {
    fontSize: s(36),
    color: colors.text,
  },
  title: {
    flex: 1,
    textAlign: "center",
    ...text(FONTS.tajawalBold, 26),
    color: colors.text,
  },
}));

export default ScreenHeader;
