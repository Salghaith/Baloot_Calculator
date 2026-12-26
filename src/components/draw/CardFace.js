import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { CARD_COLORS } from "../../constants/theme";

/** A jack of the player's suit, or an X and a penalty for whoever is out. */
const CardFace = ({ card, width }) => {
  if (card.penalty) {
    return (
      <View style={styles.center}>
        <MaterialCommunityIcons
          name={card.penalty.icon}
          size={width * 0.55}
          color={CARD_COLORS.black}
        />
        <MaterialCommunityIcons
          name="close-thick"
          size={width * 0.36}
          color={CARD_COLORS.red}
          style={styles.corner}
        />
      </View>
    );
  }

  const { name, isRed } = card.suit;
  const color = isRed ? CARD_COLORS.red : CARD_COLORS.black;

  return (
    <View style={styles.center}>
      <Text
        style={[styles.corner, styles.letter, { color, fontSize: width * 0.3 }]}
        allowFontScaling={false}
      >
        J
      </Text>
      <MaterialCommunityIcons
        name={`cards-${name}`}
        size={width * 0.62}
        color={color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  corner: {
    position: "absolute",
    top: "3%",
    left: "6%",
  },
  letter: {
    fontWeight: "bold",
  },
});

export default CardFace;
