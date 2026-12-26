import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { MAX_PLAYERS, MIN_PLAYERS } from "../../constants/draw";
import { DRAW_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const StepButton = ({ icon, label, onPress, disabled }) => {
  const styles = useStyles();

  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabledButton]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <MaterialCommunityIcons name={icon} style={styles.icon} />
    </TouchableOpacity>
  );
};

const PlayerCountPicker = ({ count, onChange, disabled }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();

  return (
    <View style={styles.container}>
      <View style={styles.stepper}>
        <StepButton
          icon="minus"
          label={DRAW_STRINGS.removePlayer}
          onPress={() => onChange(count - 1)}
          disabled={disabled || count === MIN_PLAYERS}
        />
        <Text style={styles.count}>{formatNumber(count)}</Text>
        <StepButton
          icon="plus"
          label={DRAW_STRINGS.addPlayer}
          onPress={() => onChange(count + 1)}
          disabled={disabled || count === MAX_PLAYERS}
        />
      </View>
      <Text style={styles.label}>{DRAW_STRINGS.playerCount}</Text>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, f, text, colors }) => ({
  container: {
    width: "94%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: s(10),
    borderRadius: s(17),
    backgroundColor: colors.surface,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    width: s(44),
    height: s(44),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(8),
    backgroundColor: colors.primary,
  },
  disabledButton: {
    opacity: 0.35,
  },
  icon: {
    fontSize: s(26),
    color: colors.onPrimary,
  },
  count: {
    minWidth: s(60),
    textAlign: "center",
    ...text(FONTS.tajawalBold, 28),
    // Tajawal draws numbers above the middle of the line.
    top: f(4),
    color: colors.text,
  },
  label: {
    ...text(FONTS.tajawalBold, 20),
    color: colors.text,
    marginRight: s(6),
  },
}));

export default PlayerCountPicker;
