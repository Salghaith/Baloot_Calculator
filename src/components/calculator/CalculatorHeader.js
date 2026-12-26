import { EvilIcons, Feather } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";

const CalculatorHeader = ({ onUndo, onNewGame }) => (
  <View style={styles.header}>
    <TouchableOpacity style={styles.undoButton} onPress={onUndo}>
      <EvilIcons name="undo" size={30} />
      <Text style={styles.text}>{CALCULATOR_STRINGS.undo}</Text>
    </TouchableOpacity>
    <Image
      source={require("../../../assets/aoun-logo.png")}
      style={styles.logo}
    />
    <TouchableOpacity style={styles.newGameButton} onPress={onNewGame}>
      <Text style={[styles.text, styles.newGameText]}>
        {CALCULATOR_STRINGS.newGame}
      </Text>
      <Feather name="plus-square" size={27} style={styles.newGameIcon} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    marginTop: 8,
    alignItems: "center",
  },
  undoButton: {
    height: 30,
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    height: 70,
    width: 77,
    marginLeft: "22%",
  },
  newGameButton: {
    marginLeft: "10%",
    flexDirection: "row",
    borderColor: "red",
    height: 35,
    alignItems: "center",
  },
  text: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: 18,
  },
  newGameText: {
    marginTop: 4,
  },
  newGameIcon: {
    marginLeft: 5,
  },
});

export default CalculatorHeader;
