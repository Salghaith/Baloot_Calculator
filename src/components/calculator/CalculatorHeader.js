import { EvilIcons, Feather } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

const CalculatorHeader = ({ onUndo, onNewGame }) => {
  const styles = useStyles();

  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.undoButton} onPress={onUndo}>
        <EvilIcons name="undo" size={styles.undoIcon.fontSize} />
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
        <Feather
          name="plus-square"
          size={styles.newGameIcon.fontSize}
          style={styles.newGameIcon}
        />
      </TouchableOpacity>
    </View>
  );
};

const useStyles = createResponsiveStyles((s) => ({
  header: {
    flexDirection: "row",
    marginTop: s(8),
    alignItems: "center",
  },
  undoButton: {
    height: s(30),
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    height: s(70),
    width: s(77),
    marginLeft: "22%",
  },
  newGameButton: {
    marginLeft: "10%",
    flexDirection: "row",
    borderColor: "red",
    height: s(35),
    alignItems: "center",
  },
  text: {
    fontFamily: FONTS.tajawalMedium,
    fontSize: s(18),
  },
  newGameText: {
    marginTop: s(4),
  },
  undoIcon: {
    fontSize: s(30),
  },
  newGameIcon: {
    fontSize: s(27),
    marginLeft: s(5),
  },
}));

export default CalculatorHeader;
