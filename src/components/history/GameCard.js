import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { HISTORY_STRINGS, TEAM_NAMES } from "../../constants/strings";
import { FONTS } from "../../constants/theme";
import { useSettings } from "../../context/SettingsContext";
import createResponsiveStyles from "../../utils/createResponsiveStyles";
import { formatDateTime } from "../../utils/dates";
import RoundRow from "../RoundRow";

const TeamResult = ({ name, total, isWinner }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();

  return (
    <View style={styles.team}>
      <Text style={styles.name}>{name}</Text>
      <Text style={[styles.total, isWinner && styles.winnerTotal]}>
        {formatNumber(total)}
      </Text>
    </View>
  );
};

/** A finished game's result; pressing it shows or hides all its rounds. */
const GameCard = ({ game }) => {
  const styles = useStyles();
  const { formatNumber } = useSettings();
  const [isExpanded, setIsExpanded] = useState(false);

  const { winner, rounds, endedAt } = game;
  const lastRound = rounds[rounds.length - 1];

  return (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => setIsExpanded(!isExpanded)}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
      >
        <View style={styles.topRow}>
          <MaterialCommunityIcons
            name={isExpanded ? "chevron-up" : "chevron-down"}
            style={styles.chevron}
          />
          <Text style={styles.date}>
            {formatNumber(formatDateTime(endedAt))}
          </Text>
          <Text style={styles.winner}>
            {HISTORY_STRINGS.winner(TEAM_NAMES[winner])}
          </Text>
        </View>
        <View style={styles.result}>
          <TeamResult
            name={TEAM_NAMES.team2}
            total={lastRound.total2}
            isWinner={winner === "team2"}
          />
          <TeamResult
            name={TEAM_NAMES.team1}
            total={lastRound.total1}
            isWinner={winner === "team1"}
          />
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.rounds}>
          {rounds.map((round) => (
            <RoundRow key={round.id} round={round} />
          ))}
          <View style={styles.divider} />
        </View>
      )}
    </View>
  );
};

const useStyles = createResponsiveStyles(({ s, text, colors }) => ({
  card: {
    backgroundColor: colors.surface,
    borderRadius: s(17),
    padding: s(12),
    marginBottom: s(12),
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  chevron: {
    fontSize: s(26),
    color: colors.mutedText,
  },
  date: {
    flex: 1,
    ...text(FONTS.tajawalMedium, 14),
    color: colors.mutedText,
    marginLeft: s(4),
  },
  winner: {
    ...text(FONTS.tajawalBold, 17),
    color: colors.accent,
  },
  result: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: s(8),
  },
  team: {
    alignItems: "center",
    minWidth: s(100),
  },
  name: {
    ...text(FONTS.tajawalMedium, 18),
    color: colors.text,
  },
  total: {
    ...text(FONTS.tajawalBold, 34),
    color: colors.mutedText,
  },
  winnerTotal: {
    color: colors.text,
  },
  rounds: {
    marginTop: s(8),
    paddingVertical: s(8),
    borderRadius: s(12),
    backgroundColor: colors.box,
  },
  divider: {
    position: "absolute",
    alignSelf: "center",
    top: s(12),
    bottom: s(12),
    width: s(3),
    borderRadius: s(20),
    backgroundColor: colors.accent,
  },
}));

export default GameCard;
