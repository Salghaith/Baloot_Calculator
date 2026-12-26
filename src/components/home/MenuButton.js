import { Text, TouchableOpacity } from "react-native";

import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const MenuButton = ({ title, onPress }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  button: {
    width: s(330),
    height: s(41),
    backgroundColor: COLORS.primary,
    borderRadius: s(8),
    alignItems: "center",
    marginTop: s(25),
  },
  text: {
    fontFamily: FONTS.tajawalBold,
    fontSize: s(24),
    lineHeight: s(45),
    color: COLORS.white,
  },
}));

export default MenuButton;
