import { Text, TouchableOpacity, View } from "react-native";

import { QUICK_SCORES } from "../../constants/game";
import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** One team's column of one-tap score buttons. */
const QuickScoreButtons = ({ onSelect }) => {
  const styles = useStyles();

  return (
    <View>
      {QUICK_SCORES.map((score, index) => (
        <TouchableOpacity
          key={score}
          style={[styles.button, index > 0 && styles.spacedButton]}
          onPress={() => onSelect(score)}
        >
          <Text style={styles.text}>{`+${score}`}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  button: {
    alignItems: "center",
    justifyContent: "center",
    width: s(88),
    height: s(41),
    backgroundColor: COLORS.primary,
    marginHorizontal: s(8),
    borderRadius: s(8),
  },
  spacedButton: {
    marginTop: s(8),
  },
  text: {
    fontFamily: FONTS.changaRegular,
    fontSize: s(18),
    color: COLORS.white,
  },
}));

export default QuickScoreButtons;
