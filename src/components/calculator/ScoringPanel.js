import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { COLORS } from "../../constants/theme";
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
}) => (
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

const styles = StyleSheet.create({
  container: {
    width: "94%",
    marginTop: 30,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
  },
  quickScores: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  inputs: {
    marginHorizontal: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 23,
    marginBottom: 8,
  },
  leftInput: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 8,
  },
  rightInput: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 16,
  },
});

export default ScoringPanel;
