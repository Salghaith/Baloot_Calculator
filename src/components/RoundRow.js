import { Text, View } from "react-native";

import { useSettings } from "../context/SettingsContext";
import createResponsiveStyles from "../utils/createResponsiveStyles";

const TeamResult = ({ score, total, showTotal }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();

  return (
    <View style={styles.team}>
      <Text style={styles.number}>{formatNumber(score)}</Text>
      {showTotal && (
        <>
          <View style={styles.separator} />
          <Text style={styles.number}>{formatNumber(total)}</Text>
        </>
      )}
    </View>
  );
};

/**
 * One played round, with team 1 on the right. The first round's total equals
 * its score, so it's hidden.
 */
const RoundRow = ({ round }) => {
  const styles = useStyles();
  const showTotal = round.id !== 1;

  return (
    <View style={styles.row}>
      <TeamResult
        score={round.team2}
        total={round.total2}
        showTotal={showTotal}
      />
      <TeamResult
        score={round.team1}
        total={round.total1}
        showTotal={showTotal}
      />
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, numberText, colors }) => ({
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
    ...numberText(24),
    color: colors.accent,
  },
  separator: {
    width: s(50),
    height: 1,
    backgroundColor: colors.accent,
  },
}));

export default RoundRow;
