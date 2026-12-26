import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { SUITS } from "../../constants/draw";
import { DRAW_STRINGS } from "../../constants/strings";
import { CARD_COLORS, FONTS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";

/** The two partners who got a jack of the same color. */
const Team = ({ cards, isRed }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();

  const color = isRed ? CARD_COLORS.red : CARD_COLORS.black;
  const suits = SUITS.filter((suit) => suit.isRed === isRed);
  const players = cards
    .map((card, index) => ({ card, number: index + 1 }))
    .filter(({ card }) => card.suit?.isRed === isRed)
    .map(({ number }) => formatNumber(number));

  return (
    <View style={styles.team}>
      <View style={styles.suits}>
        {suits.map(({ name }) => (
          <MaterialCommunityIcons
            key={name}
            name={`cards-${name}`}
            style={[styles.suit, { color }]}
          />
        ))}
        <Text style={[styles.teamName, { color }]}>
          {isRed ? DRAW_STRINGS.redTeam : DRAW_STRINGS.blackTeam}
        </Text>
      </View>
      <Text style={styles.players}>{players.join(DRAW_STRINGS.and)}</Text>
    </View>
  );
};

/** Who plays with whom, and what the players left out have to do. */
const DrawResults = ({ cards }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();
  const hasTeams = cards.length >= SUITS.length;

  return (
    <View style={styles.container}>
      {hasTeams && (
        <View style={styles.teams}>
          <Team cards={cards} isRed />
          <Team cards={cards} isRed={false} />
        </View>
      )}
      {cards.map(
        ({ penalty }, index) =>
          penalty && (
            <View key={index} style={styles.penalty}>
              <MaterialCommunityIcons
                name={penalty.icon}
                style={styles.penaltyIcon}
              />
              <Text style={styles.penaltyText}>
                {`${DRAW_STRINGS.player(formatNumber(index + 1))}: ${penalty.text}`}
              </Text>
            </View>
          )
      )}
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  container: {
    width: "100%",
  },
  teams: {
    flexDirection: "row",
    gap: s(10),
    marginBottom: s(8),
  },
  team: {
    flex: 1,
    alignItems: "center",
    paddingVertical: s(8),
    borderRadius: s(12),
    // Suits keep their real colors, so they need a card's background.
    backgroundColor: CARD_COLORS.face,
    borderWidth: 1,
    borderColor: CARD_COLORS.border,
  },
  suits: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(3),
  },
  suit: {
    fontSize: s(20),
  },
  teamName: {
    ...text(FONTS.tajawalBold, 17),
  },
  players: {
    ...text(FONTS.tajawalBold, 24),
    color: CARD_COLORS.black,
  },
  penalty: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: s(8),
    paddingVertical: s(2),
  },
  penaltyIcon: {
    fontSize: s(22),
    color: colors.accent,
  },
  penaltyText: {
    flexShrink: 1,
    ...text(FONTS.tajawalMedium, 17),
    color: colors.text,
    writingDirection: "rtl",
  },
}));

export default DrawResults;
