import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const PhotoButton = ({ onPress }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text} numberOfLines={1}>
        {CALCULATOR_STRINGS.takePhoto}
      </Text>
      <MaterialCommunityIcons name="camera" style={styles.icon} />
    </TouchableOpacity>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  button: {
    flex: 1,
    height: s(48),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: s(6),
    paddingHorizontal: s(6),
    marginHorizontal: s(8),
    borderRadius: s(8),
    backgroundColor: colors.primary,
  },
  text: {
    flexShrink: 1,
    ...text(FONTS.tajawalBold, 17),
    color: colors.onPrimary,
  },
  icon: {
    fontSize: s(22),
    color: colors.onPrimary,
  },
}));

export default PhotoButton;
