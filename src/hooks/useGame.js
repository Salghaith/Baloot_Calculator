import { useEffect, useState } from "react";

import { clearRounds, loadRounds, saveRounds } from "../services/gameStorage";
import { createRound, EMPTY_TOTALS, subtractRound } from "../utils/scoring";

/** Owns the current game: its rounds, its totals and their persistence. */
const useGame = () => {
  const [rounds, setRounds] = useState([]);
  const [totals, setTotals] = useState(EMPTY_TOTALS);

  useEffect(() => {
    const restoreGame = async () => {
      const savedRounds = await loadRounds();
      if (!savedRounds) return;

      setRounds(savedRounds);
      if (savedRounds.length > 0) {
        const lastRound = savedRounds[savedRounds.length - 1];
        setTotals({
          team1: lastRound.total1 || 0,
          team2: lastRound.total2 || 0,
        });
      }
    };

    restoreGame();
  }, []);

  const updateRounds = (updatedRounds) => {
    setRounds(updatedRounds);
    saveRounds(updatedRounds);
  };

  /** Adds a round and returns it. */
  const addRound = (team1, team2) => {
    const round = createRound(rounds, totals, team1, team2);
    updateRounds([...rounds, round]);
    setTotals({ team1: round.total1, team2: round.total2 });
    return round;
  };

  const undoLastRound = () => {
    const lastRound = rounds[rounds.length - 1];
    updateRounds(rounds.slice(0, -1));
    setTotals(subtractRound(totals, lastRound));
  };

  const resetGame = () => {
    setRounds([]);
    setTotals(EMPTY_TOTALS);
    clearRounds();
  };

  return { rounds, totals, addRound, undoLastRound, resetGame };
};

export default useGame;
