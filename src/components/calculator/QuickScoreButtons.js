import { Text, TouchableOpacity, View } from "react-native";

import { QUICK_SCORES } from "../../constants/game";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** One team's column of one-tap score buttons. */
const QuickScoreButtons = ({ onSelect }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();

  return (
    <View style={styles.column}>
      {QUICK_SCORES.map((score) => (
        <TouchableOpacity
          key={score}
          style={styles.button}
          onPress={() => onSelect(score)}
        >
          <Text style={styles.text}>{formatNumber(`+${score}`)}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, numberText, colors }) => ({
  column: {
    gap: s(8),
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    width: s(88),
    height: s(41),
    backgroundColor: colors.primary,
    borderRadius: s(8),
  },
  text: {
    ...numberText(18),
    color: colors.onPrimary,
  },
}));

export default QuickScoreButtons;
