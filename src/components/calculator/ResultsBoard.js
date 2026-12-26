import { FlatList, StyleSheet, View } from "react-native";

import { COLORS } from "../../constants/theme";
import RoundRow from "./RoundRow";

/** Scrollable list of played rounds; `listRef` gives access to the list. */
const ResultsBoard = ({ rounds, listRef }) => (
  <View style={styles.board}>
    <View style={styles.listContainer}>
      <FlatList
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

const styles = StyleSheet.create({
  board: {
    width: "90%",
    height: "44%",
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    marginTop: 20,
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
    width: 3,
    backgroundColor: COLORS.primary,
    marginVertical: 10,
    borderRadius: 20,
    position: "absolute",
  },
});

export default ResultsBoard;
