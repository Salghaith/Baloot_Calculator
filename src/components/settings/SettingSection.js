import { Text, View } from "react-native";

import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** One preference: its title, an optional explanation and its control. */
const SettingSection = ({ title, description, children }) => {
  const styles = useStyles();

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      <View style={styles.control}>{children}</View>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  section: {
    backgroundColor: colors.surface,
    borderRadius: s(17),
    padding: s(16),
    marginBottom: s(14),
  },
  title: {
    ...text(FONTS.tajawalBold, 20),
    color: colors.text,
    textAlign: "right",
  },
  description: {
    ...text(FONTS.tajawalMedium, 15),
    color: colors.mutedText,
    textAlign: "right",
    marginTop: s(4),
  },
  control: {
    marginTop: s(12),
  },
}));

export default SettingSection;
