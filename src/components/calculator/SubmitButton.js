import { Text, TouchableOpacity } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const SubmitButton = ({ onPress }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{CALCULATOR_STRINGS.submit}</Text>
    </TouchableOpacity>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  button: {
    width: s(304),
    height: s(41),
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(8),
    marginTop: s(20),
  },
  text: {
    color: colors.onPrimary,
    ...text(FONTS.tajawalBold, 24),
  },
}));

export default SubmitButton;
