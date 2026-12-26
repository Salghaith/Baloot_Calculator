import { WINNING_SCORE } from "../constants/game";

export const EMPTY_TOTALS = { team1: 0, team2: 0 };

/** Builds the next round, including the running totals after it is played. */
export const createRound = (rounds, totals, team1, team2) => ({
  id: rounds.length + 1,
  team1,
  team2,
  total1: totals.team1 + team1,
  total2: totals.team2 + team2,
});

/** Returns the totals as they were before `round` was played. */
export const subtractRound = (totals, round) => ({
  team1: totals.team1 - round.team1,
  team2: totals.team2 - round.team2,
});

/** Returns "team1" or "team2" if `round` ended the game, otherwise null. */
export const getWinner = ({ total1, total2 }) => {
  const isScoreReached = total1 >= WINNING_SCORE || total2 >= WINNING_SCORE;
  if (!isScoreReached || total1 === total2) return null;

  return total1 > total2 ? "team1" : "team2";
};
