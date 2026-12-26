import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { COLORS, FONTS } from "../../constants/theme";

const SubmitButton = ({ onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>{CALCULATOR_STRINGS.submit}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: 304,
    height: 41,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginTop: 20,
  },
  text: {
    color: COLORS.white,
    fontFamily: FONTS.tajawalBold,
    fontSize: 24,
    lineHeight: 45,
  },
});

export default SubmitButton;
