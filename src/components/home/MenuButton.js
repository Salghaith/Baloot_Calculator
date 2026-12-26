import { Text, TouchableOpacity } from "react-native";

import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const MenuButton = ({ title, onPress }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const useStyles = createResponsiveStyles(({ s, f, text, colors }) => ({
  button: {
    width: s(330),
    height: f(41),
    backgroundColor: colors.primary,
    borderRadius: s(8),
    alignItems: "center",
    marginTop: s(25),
  },
  text: {
    ...text(FONTS.tajawalBold, 24),
    lineHeight: f(45),
    color: colors.onPrimary,
  },
}));

export default MenuButton;
