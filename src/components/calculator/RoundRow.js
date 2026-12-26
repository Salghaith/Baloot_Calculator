import { StyleSheet, Text, View } from "react-native";

import { COLORS, FONTS } from "../../constants/theme";

const TeamResult = ({ score, total, showTotal }) => (
  <View style={styles.team}>
    <Text style={styles.number}>{score}</Text>
    {showTotal && (
      <>
        <View style={styles.separator} />
        <Text style={styles.number}>{total}</Text>
      </>
    )}
  </View>
);

/** One played round; the first round's total equals its score, so it's hidden. */
const RoundRow = ({ round }) => {
  const showTotal = round.id !== 1;

  return (
    <View style={styles.row}>
      <TeamResult
        score={round.team1}
        total={round.total1}
        showTotal={showTotal}
      />
      <TeamResult
        score={round.team2}
        total={round.total2}
        showTotal={showTotal}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    marginBottom: 5,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  team: {
    alignItems: "center",
    minWidth: 50,
  },
  number: {
    fontSize: 24,
    fontFamily: FONTS.changaRegular,
    color: COLORS.primary,
  },
  separator: {
    width: 50,
    height: 1,
    backgroundColor: COLORS.primary,
  },
});

export default RoundRow;
