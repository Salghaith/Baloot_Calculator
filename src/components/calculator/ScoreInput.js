import { TextInput } from "react-native";

import { MAX_SCORE_INPUT_LENGTH } from "../../constants/game";
import { FONTS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import { parseScore } from "../../utils/numbers";

/** Numeric score field; a value of 0 is shown as an empty field. */
const ScoreInput = ({ value, onChange, style }) => {
  const styles = useStyles();
  const { formatNumber, colors } = useSettings();

  return (
    <TextInput
      style={[styles.input, style]}
      autoCapitalize="none"
      autoCorrect={false}
      keyboardType="numeric"
      selectionColor={colors.accent}
      keyboardAppearance={colors.isDark ? "dark" : "light"}
      maxLength={MAX_SCORE_INPUT_LENGTH}
      value={value !== 0 ? formatNumber(value) : ""}
      onChangeText={(text) => onChange(parseScore(text))}
    />
  );
};

const useStyles = createResponsiveStyles(({ s, f, colors }) => ({
  input: {
    width: s(104),
    height: s(48),
    padding: 0,
    // Tajawal draws numbers above the middle of the line.
    paddingTop: f(6),
    backgroundColor: colors.box,
    borderTopLeftRadius: s(16),
    borderTopRightRadius: s(16),
    textAlign: "center",
    fontFamily: FONTS.tajawalMedium,
    fontSize: f(22),
    color: colors.text,
  },
}));

export default ScoreInput;
