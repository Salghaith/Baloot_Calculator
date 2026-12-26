import { useEffect, useRef, useState } from "react";

import {
  clearCurrentGame,
  loadGameId,
  loadRounds,
  saveGameId,
  saveRounds,
} from "../services/gameStorage";
import { removeGame, saveGame } from "../services/historyStorage";
import {
  createRound,
  EMPTY_TOTALS,
  getWinner,
  subtractRound,
} from "../utils/scoring";

/** Owns the current game: its rounds, its totals and their persistence. */
const useGame = () => {
  const [rounds, setRounds] = useState([]);
  const [totals, setTotals] = useState(EMPTY_TOTALS);
  const gameId = useRef(null);

  useEffect(() => {
    const restoreGame = async () => {
      const [savedRounds, savedGameId] = await Promise.all([
        loadRounds(),
        loadGameId(),
      ]);
      if (!savedRounds) return;

      gameId.current = savedGameId;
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

  /**
   * Keeps the history in step with the current game: it is there only while
   * the game has a winner, so undoing the winning round takes it out again.
   */
  const updateHistory = (updatedRounds) => {
    if (!gameId.current) {
      gameId.current = String(Date.now());
      saveGameId(gameId.current);
    }

    const lastRound = updatedRounds[updatedRounds.length - 1];
    const winner = lastRound ? getWinner(lastRound) : null;

    if (winner) {
      saveGame({
        id: gameId.current,
        endedAt: Date.now(),
        winner,
        rounds: updatedRounds,
      });
    } else {
      removeGame(gameId.current);
    }
  };

  const updateRounds = (updatedRounds) => {
    setRounds(updatedRounds);
    saveRounds(updatedRounds);
    updateHistory(updatedRounds);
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
    gameId.current = null;
    setRounds([]);
    setTotals(EMPTY_TOTALS);
    clearCurrentGame();
  };

  return { rounds, totals, addRound, undoLastRound, resetGame };
};

export default useGame;
