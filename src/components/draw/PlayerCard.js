import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

import { DRAW_STRINGS } from "../../constants/strings";
import { CARD_COLORS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import CardFace from "./CardFace";

const FLIP_DURATION = 400;

/** A player's card, which flips over once it is revealed, and their number. */
const PlayerCard = ({ number, card, isRevealed, width, height }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();
  const flip = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isRevealed) {
      flip.setValue(0);
      return;
    }

    const animation = Animated.timing(flip, {
      toValue: 1,
      duration: FLIP_DURATION,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [isRevealed, flip]);

  // The back narrows until it disappears, and then the front widens.
  const backScale = flip.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0, 0],
  });
  const frontScale = flip.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  return (
    <View
      style={styles.player}
      accessible
      accessibilityLabel={DRAW_STRINGS.player(number)}
    >
      <View style={{ width, height }}>
        <Animated.View
          style={[
            styles.side,
            styles.back,
            { transform: [{ scaleX: backScale }] },
          ]}
        >
          <MaterialCommunityIcons
            name="cards-playing-outline"
            size={width * 0.55}
            style={styles.backIcon}
          />
        </Animated.View>
        {card && (
          <Animated.View
            style={[
              styles.side,
              styles.front,
              { transform: [{ scaleX: frontScale }] },
            ]}
          >
            <CardFace card={card} width={width} />
          </Animated.View>
        )}
      </View>
      <Text style={styles.number}>{formatNumber(number)}</Text>
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, f, numberText, colors }) => ({
  player: {
    alignItems: "center",
  },
  side: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: s(8),
    overflow: "hidden",
  },
  back: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
  },
  backIcon: {
    color: colors.onPrimary,
    opacity: 0.6,
  },
  front: {
    backgroundColor: CARD_COLORS.face,
    borderWidth: 1,
    borderColor: CARD_COLORS.border,
  },
  number: {
    height: s(24),
    ...numberText(17),
    lineHeight: s(24),
    fontSize: Math.min(f(17), s(20)),
    color: colors.text,
  },
}));

export default PlayerCard;
