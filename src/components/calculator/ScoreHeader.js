import { Text, View } from "react-native";

import { TEAM_NAMES } from "../../constants/strings";
import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** Team names on the outer edges, with each team's total beside its name. */
const ScoreHeader = ({ totals }) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <View style={styles.team}>
        <View style={styles.box}>
          <Text style={styles.name}>{TEAM_NAMES.team1}</Text>
        </View>
        <View style={[styles.box, styles.secondBox]}>
          <Text style={styles.total}>{totals.team1}</Text>
        </View>
      </View>
      <View style={styles.team}>
        <View style={styles.box}>
          <Text style={styles.total}>{totals.team2}</Text>
        </View>
        <View style={[styles.box, styles.secondBox]}>
          <Text style={styles.name}>{TEAM_NAMES.team2}</Text>
        </View>
      </View>
    </View>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  container: {
    marginTop: s(8),
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: s(8),
  },
  team: {
    flexDirection: "row",
  },
  box: {
    height: s(75),
    width: s(75),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderRadius: s(8),
  },
  secondBox: {
    marginLeft: s(8),
  },
  name: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: s(18),
  },
  total: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: s(23),
  },
}));

export default ScoreHeader;
