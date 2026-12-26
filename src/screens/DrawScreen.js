import { ScrollView, Text, TouchableOpacity } from "react-native";

import DrawResults from "../components/draw/DrawResults";
import DrawTable from "../components/draw/DrawTable";
import PlayerCountPicker from "../components/draw/PlayerCountPicker";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import { DRAW_STRINGS } from "../constants/strings";
import { FONTS } from "../constants/theme";
import useDraw from "../hooks/useDraw";
import createResponsiveStyles from "../utils/createResponsiveStyles";

const getButtonText = (isDrawing, isDone) => {
  if (isDrawing) return DRAW_STRINGS.drawing;
  return isDone ? DRAW_STRINGS.restart : DRAW_STRINGS.start;
};

/** Draws who plays: whoever gets a jack is in, with the same color as partner. */
const DrawScreen = () => {
  const styles = useStyles();
  const {
    playerCount,
    cards,
    revealedCount,
    isDrawing,
    isDone,
    changePlayerCount,
    startDraw,
  } = useDraw();

  return (
    <Screen>
      <ScreenHeader title={DRAW_STRINGS.title} />
      <PlayerCountPicker
        count={playerCount}
        onChange={changePlayerCount}
        disabled={isDrawing}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <DrawTable
          playerCount={playerCount}
          cards={cards}
          revealedCount={revealedCount}
        />
        {isDone ? (
          <DrawResults cards={cards} />
        ) : (
          <Text style={styles.hint}>{DRAW_STRINGS.hint}</Text>
        )}
      </ScrollView>

      <TouchableOpacity
        style={[styles.button, isDrawing && styles.disabledButton]}
        onPress={startDraw}
        disabled={isDrawing}
      >
        <Text style={styles.buttonText}>
          {getButtonText(isDrawing, isDone)}
        </Text>
      </TouchableOpacity>
    </Screen>
  );
};

const useStyles = createResponsiveStyles(({ s, f, text, colors }) => ({
  scroll: {
    flex: 1,
    width: "94%",
    marginTop: s(12),
  },
  content: {
    alignItems: "center",
    paddingBottom: s(12),
  },
  hint: {
    ...text(FONTS.tajawalMedium, 17),
    color: colors.mutedText,
    textAlign: "center",
    marginTop: s(16),
  },
  button: {
    width: s(304),
    height: f(48),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(8),
    backgroundColor: colors.primary,
    marginTop: s(8),
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    ...text(FONTS.tajawalBold, 24),
    color: colors.onPrimary,
  },
}));

export default DrawScreen;
