import { Text, TouchableOpacity, View } from "react-native";

import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** A row of `{ value, label }` options where exactly one is selected. */
const OptionPicker = ({ options, selectedValue, onSelect }) => {
  const styles = useStyles();

  return (
    <View style={styles.row}>
      {options.map(({ value, label }) => {
        const isSelected = value === selectedValue;

        return (
          <TouchableOpacity
            key={value}
            style={[styles.option, isSelected && styles.selectedOption]}
            onPress={() => onSelect(value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
          >
            <Text
              style={[styles.label, isSelected && styles.selectedLabel]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, f, text, colors }) => ({
  row: {
    // The first option is on the right, where Arabic starts.
    flexDirection: "row-reverse",
    gap: s(8),
  },
  option: {
    flex: 1,
    height: f(46),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: s(4),
    borderRadius: s(8),
    backgroundColor: colors.box,
  },
  selectedOption: {
    backgroundColor: colors.primary,
  },
  label: {
    ...text(FONTS.tajawalMedium, 18),
    color: colors.text,
  },
  selectedLabel: {
    color: colors.onPrimary,
  },
}));

export default OptionPicker;
