import { TextInput } from "react-native";

import { MAX_SCORE_INPUT_LENGTH } from "../../constants/game";
import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import { parseScore } from "../../utils/numbers";

/** Numeric score field; a value of 0 is shown as an empty field. */
const ScoreInput = ({ value, onChange, style }) => {
  const styles = useStyles();

  return (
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
};

const useStyles = createResponsiveStyles((s) => ({
  input: {
    width: s(129),
    height: s(56),
    backgroundColor: COLORS.white,
    borderTopLeftRadius: s(16),
    borderTopRightRadius: s(16),
    textAlign: "center",
    fontFamily: FONTS.tajawalMedium,
    fontSize: s(23),
  },
}));

export default ScoreInput;
