import { Keyboard, TouchableWithoutFeedback, View } from "react-native";

import createResponsiveStyles from "../../utils/createResponsiveStyles";
import GamePhoto from "./GamePhoto";
import PhotoButton from "./PhotoButton";
import QuickScoreButtons from "./QuickScoreButtons";
import ScoreHeader from "./ScoreHeader";
import ScoreInput from "./ScoreInput";

/**
 * Totals, quick scores and manual score fields for both teams, with the game's
 * photo in the middle. Team 1 is on the right and team 2 on the left.
 */
const ScoringPanel = ({
  totals,
  team1Input,
  team2Input,
  onChangeTeam1Input,
  onChangeTeam2Input,
  onAddScore,
  photoUri,
  onTakePhoto,
  onRemovePhoto,
}) => {
  const styles = useStyles();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <ScoreHeader totals={totals} />

        <View style={styles.quickScores}>
          <QuickScoreButtons onSelect={(score) => onAddScore(0, score)} />
          {photoUri && <GamePhoto uri={photoUri} onRemove={onRemovePhoto} />}
          <QuickScoreButtons onSelect={(score) => onAddScore(score, 0)} />
        </View>

        <View style={styles.inputs}>
          <ScoreInput
            style={styles.leftInput}
            value={team2Input}
            onChange={onChangeTeam2Input}
          />
          <PhotoButton onPress={onTakePhoto} />
          <ScoreInput
            style={styles.rightInput}
            value={team1Input}
            onChange={onChangeTeam1Input}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const useStyles = createResponsiveStyles(({ s, colors }) => ({
  container: {
    width: "94%",
    marginTop: s(24),
    borderRadius: s(17),
    backgroundColor: colors.surface,
  },
  quickScores: {
    marginHorizontal: s(8),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: s(16),
  },
  inputs: {
    marginHorizontal: s(8),
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: s(16),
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
