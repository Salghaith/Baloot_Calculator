import { StyleSheet, Text, View } from "react-native";

import { TEAM_NAMES } from "../../constants/strings";
import { COLORS, FONTS } from "../../constants/theme";

/** Team names on the outer edges, with each team's total beside its name. */
const ScoreHeader = ({ totals }) => (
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

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 8,
  },
  team: {
    flexDirection: "row",
  },
  box: {
    height: 75,
    width: 75,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderRadius: 8,
  },
  secondBox: {
    marginLeft: 8,
  },
  name: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: 18,
  },
  total: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: 23,
  },
});

export default ScoreHeader;
