import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

import GameCard from "../components/history/GameCard";
import Screen from "../components/Screen";
import ScreenHeader from "../components/ScreenHeader";
import { HISTORY_STRINGS } from "../constants/strings";
import { FONTS } from "../constants/theme";
import { loadGames } from "../services/historyStorage";
import createResponsiveStyles from "../utils/createResponsiveStyles";

const EmptyHistory = () => {
  const styles = useStyles();

  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{HISTORY_STRINGS.empty}</Text>
      <Text style={styles.emptyHint}>{HISTORY_STRINGS.emptyHint}</Text>
    </View>
  );
};

/** Every game that was played to the end, newest first. */
const HistoryScreen = () => {
  const styles = useStyles();
  const [games, setGames] = useState(null);

  useEffect(() => {
    loadGames().then(setGames);
  }, []);

  return (
    <Screen>
      <ScreenHeader title={HISTORY_STRINGS.title} />
      {games && (
        <FlatList
          style={styles.list}
          data={games}
          keyExtractor={(game) => game.id}
          renderItem={({ item }) => <GameCard game={item} />}
          ListEmptyComponent={EmptyHistory}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Screen>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  list: {
    width: "94%",
  },
  empty: {
    alignItems: "center",
    marginTop: s(200),
  },
  emptyTitle: {
    ...text(FONTS.tajawalBold, 22),
    color: colors.text,
    textAlign: "center",
  },
  emptyHint: {
    ...text(FONTS.tajawalMedium, 17),
    color: colors.mutedText,
    textAlign: "center",
    marginTop: s(8),
  },
}));

export default HistoryScreen;
