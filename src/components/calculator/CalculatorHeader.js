import { EvilIcons, Feather } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { CALCULATOR_STRINGS } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import Logo from "../Logo";

const CalculatorHeader = ({ onUndo, onNewGame }) => {
  const styles = useStyles();

  return (
    <View style={styles.header}>
      <View style={[styles.side, styles.leftSide]}>
        <TouchableOpacity style={styles.button} onPress={onUndo}>
          <EvilIcons name="undo" style={styles.undoIcon} />
          <Text style={styles.text}>{CALCULATOR_STRINGS.undo}</Text>
        </TouchableOpacity>
      </View>
      <Logo style={styles.logo} />
      <View style={[styles.side, styles.rightSide]}>
        <TouchableOpacity style={styles.button} onPress={onNewGame}>
          <Text style={styles.text}>{CALCULATOR_STRINGS.newGame}</Text>
          <Feather name="plus-square" style={styles.newGameIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  header: {
    width: "94%",
    flexDirection: "row",
    marginTop: s(8),
    alignItems: "center",
  },
  side: {
    flex: 1,
  },
  leftSide: {
    alignItems: "flex-start",
  },
  rightSide: {
    alignItems: "flex-end",
  },
  button: {
    height: s(44),
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    height: s(70),
    width: s(77),
  },
  text: {
    ...text(FONTS.tajawalMedium, 18),
    color: colors.text,
  },
  undoIcon: {
    fontSize: s(30),
    color: colors.text,
  },
  newGameIcon: {
    fontSize: s(27),
    color: colors.text,
    marginLeft: s(5),
  },
}));

export default CalculatorHeader;
