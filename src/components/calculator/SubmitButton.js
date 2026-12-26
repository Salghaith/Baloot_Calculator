import { Text, TouchableOpacity } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const SubmitButton = ({ onPress }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{CALCULATOR_STRINGS.submit}</Text>
    </TouchableOpacity>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  button: {
    width: s(304),
    height: s(41),
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(8),
    marginTop: s(20),
  },
  text: {
    color: COLORS.white,
    fontFamily: FONTS.tajawalBold,
    fontSize: s(24),
    lineHeight: s(45),
  },
}));

export default SubmitButton;
