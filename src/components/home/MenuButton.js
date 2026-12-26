import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { COLORS, FONTS } from "../../constants/theme";

const MenuButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: 330,
    height: 41,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 25,
  },
  text: {
    fontFamily: FONTS.tajawalBold,
    fontSize: 24,
    lineHeight: 45,
    color: COLORS.white,
  },
});

export default MenuButton;
