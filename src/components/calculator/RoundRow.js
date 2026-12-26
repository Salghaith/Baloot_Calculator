import { Text, View } from "react-native";

import { COLORS, FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const TeamResult = ({ score, total, showTotal }) => {
  const styles = useStyles();

  return (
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
};

/** One played round; the first round's total equals its score, so it's hidden. */
const RoundRow = ({ round }) => {
  const styles = useStyles();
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

const useStyles = createResponsiveStyles((s) => ({
  row: {
    marginBottom: s(5),
    flexDirection: "row",
    justifyContent: "space-around",
  },
  team: {
    alignItems: "center",
    minWidth: s(50),
  },
  number: {
    fontSize: s(24),
    fontFamily: FONTS.changaRegular,
    color: COLORS.primary,
  },
  separator: {
    width: s(50),
    height: 1,
    backgroundColor: COLORS.primary,
  },
}));

export default RoundRow;
