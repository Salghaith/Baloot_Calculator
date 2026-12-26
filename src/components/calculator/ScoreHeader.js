import { Text, View } from "react-native";

import { TEAM_NAMES } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** Team names on the outer edges, with each team's total beside its name. */
const ScoreHeader = ({ totals }) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <View style={styles.team}>
        <TeamName name={TEAM_NAMES.team2} />
        <TeamTotal total={totals.team2} />
      </View>
      <View style={styles.team}>
        <TeamTotal total={totals.team1} />
        <TeamName name={TEAM_NAMES.team1} />
      </View>
    </View>
  );
};

const TeamName = ({ name }) => {
  const styles = useStyles();

  return (
    <View style={[styles.box, styles.nameBox]}>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
};

const TeamTotal = ({ total }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();
  const isLong = String(total).length > 3;

  return (
    <View style={[styles.box, styles.totalBox]}>
      <Text
        style={[styles.total, isLong && styles.longTotal]}
        numberOfLines={1}
      >
        {formatNumber(total)}
      </Text>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, f, text, colors }) => ({
  container: {
    marginTop: s(8),
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: s(8),
  },
  team: {
    flexDirection: "row",
    gap: s(8),
  },
  box: {
    height: s(92),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: s(4),
    backgroundColor: colors.box,
    borderRadius: s(8),
  },
  nameBox: {
    width: s(62),
  },
  totalBox: {
    width: s(118),
  },
  name: {
    ...text(FONTS.tajawalMedium, 18),
    color: colors.text,
  },
  total: {
    ...text(FONTS.tajawalBold, 44),
    // Tajawal draws numbers above the middle of the line.
    top: f(6.5),
    color: colors.text,
  },
  longTotal: {
    ...text(FONTS.tajawalBold, 27),
    top: f(4),
  },
}));

export default ScoreHeader;
