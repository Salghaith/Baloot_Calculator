import { StyleSheet, TextInput } from "react-native";

import { MAX_SCORE_INPUT_LENGTH } from "../../constants/game";
import { COLORS, FONTS } from "../../constants/theme";
import { parseScore } from "../../utils/numbers";

/** Numeric score field; a value of 0 is shown as an empty field. */
const ScoreInput = ({ value, onChange, style }) => (
  <TextInput
    style={[styles.input, style]}
    autoCapitalize="none"
    autoCorrect={false}
    keyboardType="numeric"
    maxLength={MAX_SCORE_INPUT_LENGTH}
    value={value !== 0 ? String(value) : ""}
    onChangeText={(text) => onChange(parseScore(text))}
  />
);

const styles = StyleSheet.create({
  input: {
    width: 129,
    height: 56,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    textAlign: "center",
    fontFamily: FONTS.tajawalMedium,
    fontSize: 23,
  },
});

export default ScoreInput;
