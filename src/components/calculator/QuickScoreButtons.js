import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { QUICK_SCORES } from "../../constants/game";
import { COLORS, FONTS } from "../../constants/theme";

/** One team's column of one-tap score buttons. */
const QuickScoreButtons = ({ onSelect }) => (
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

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    width: 88,
    height: 41,
    backgroundColor: COLORS.primary,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  spacedButton: {
    marginTop: 8,
  },
  text: {
    fontFamily: FONTS.changaRegular,
    fontSize: 18,
    color: COLORS.white,
  },
});

export default QuickScoreButtons;
