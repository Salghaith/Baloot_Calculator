import { Text, TouchableOpacity, View } from "react-native";

import { SETTINGS_STRINGS } from "../../constants/strings";
import { FONTS, THEMES } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** A preview of each theme, drawn with the theme's own colors. */
const ThemePicker = ({ selectedTheme, onSelect }) => {
  const styles = useStyles();

  return (
    <View style={styles.row}>
      {Object.entries(THEMES).map(([name, theme]) => {
        const isSelected = name === selectedTheme;

        return (
          <TouchableOpacity
            key={name}
            style={[
              styles.option,
              { backgroundColor: theme.background },
              isSelected && styles.selectedOption,
            ]}
            onPress={() => onSelect(name)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
          >
            <View style={[styles.panel, { backgroundColor: theme.surface }]}>
              <View
                style={[styles.button, { backgroundColor: theme.primary }]}
              />
            </View>
            <Text
              style={[styles.label, { color: theme.text }]}
              numberOfLines={1}
            >
              {SETTINGS_STRINGS.themes[name]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  row: {
    flexDirection: "row-reverse",
    gap: s(8),
  },
  option: {
    flex: 1,
    alignItems: "center",
    padding: s(8),
    borderRadius: s(12),
    borderWidth: s(3),
    borderColor: "transparent",
  },
  selectedOption: {
    borderColor: colors.accent,
  },
  panel: {
    width: "100%",
    height: s(56),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(8),
  },
  button: {
    width: "70%",
    height: s(18),
    borderRadius: s(5),
  },
  label: {
    ...text(FONTS.tajawalMedium, 17),
    marginTop: s(8),
  },
}));

export default ThemePicker;
