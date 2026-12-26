import { Keyboard, TouchableWithoutFeedback, View } from "react-native";

import { COLORS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import QuickScoreButtons from "./QuickScoreButtons";
import ScoreHeader from "./ScoreHeader";
import ScoreInput from "./ScoreInput";

/** Totals, quick scores and manual score fields for both teams. */
const ScoringPanel = ({
  totals,
  team1Input,
  team2Input,
  onChangeTeam1Input,
  onChangeTeam2Input,
  onAddScore,
}) => {
  const styles = useStyles();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <ScoreHeader totals={totals} />

        <View style={styles.quickScores}>
          <QuickScoreButtons onSelect={(score) => onAddScore(score, 0)} />
          <QuickScoreButtons onSelect={(score) => onAddScore(0, score)} />
        </View>

        <View style={styles.inputs}>
          <ScoreInput
            style={styles.leftInput}
            value={team1Input}
            onChange={onChangeTeam1Input}
          />
          <ScoreInput
            style={styles.rightInput}
            value={team2Input}
            onChange={onChangeTeam2Input}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  container: {
    width: "94%",
    marginTop: s(30),
    borderRadius: s(17),
    backgroundColor: COLORS.surface,
  },
  quickScores: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: s(24),
  },
  inputs: {
    marginHorizontal: s(8),
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: s(23),
    marginBottom: s(8),
  },
  leftInput: {
    borderBottomLeftRadius: s(16),
    borderBottomRightRadius: s(8),
  },
  rightInput: {
    borderBottomLeftRadius: s(8),
    borderBottomRightRadius: s(16),
  },
}));

export default ScoringPanel;
