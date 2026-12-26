import { FlatList, View } from "react-native";

import createResponsiveStyles from "../../utils/createResponsiveStyles";
import RoundRow from "../RoundRow";

/** Scrollable list of played rounds; `listRef` gives access to the list. */
const ResultsBoard = ({ rounds, listRef }) => {
  const styles = useStyles();

  return (
    <View style={styles.board}>
      <View style={styles.listContainer}>
        <FlatList
          // The board shrinks when a photo appears; keep the last round visible.
          onLayout={() => listRef.current?.scrollToEnd({ animated: true })}
          ref={listRef}
          style={styles.list}
          data={rounds}
          keyExtractor={(round) => round.id}
          renderItem={({ item }) => <RoundRow round={item} />}
          onContentSizeChange={() =>
            listRef.current?.scrollToEnd({ animated: true })
          }
        />
      </View>
      <View style={styles.divider} />
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, colors }) => ({
  board: {
    width: "90%",
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: s(17),
    marginTop: s(20),
    flexDirection: "row",
    justifyContent: "center",
  },
  listContainer: {
    width: "100%",
    alignItems: "center",
  },
  list: {
    width: "100%",
    flex: 1,
  },
  divider: {
    height: "94%",
    width: s(3),
    backgroundColor: colors.accent,
    marginVertical: s(10),
    borderRadius: s(20),
    position: "absolute",
  },
}));

export default ResultsBoard;
