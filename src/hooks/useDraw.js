import { useEffect, useState } from "react";

import { DEFAULT_PLAYERS, MAX_PLAYERS, MIN_PLAYERS } from "../constants/draw";
import { dealCards } from "../utils/draw";

/** Time before the first card is revealed, and between each one and the next. */
const FIRST_REVEAL_DELAY = 700;
const REVEAL_DELAY = 450;

/** Owns the draw: how many players there are, their cards and the reveal. */
const useDraw = () => {
  const [playerCount, setPlayerCount] = useState(DEFAULT_PLAYERS);
  const [cards, setCards] = useState(null);
  const [revealedCount, setRevealedCount] = useState(0);

  const isDone = cards !== null && revealedCount === playerCount;
  const isDrawing = cards !== null && !isDone;

  // Reveal the cards one by one.
  useEffect(() => {
    if (!isDrawing) return;

    const timer = setTimeout(
      () => setRevealedCount(revealedCount + 1),
      revealedCount === 0 ? FIRST_REVEAL_DELAY : REVEAL_DELAY
    );
    return () => clearTimeout(timer);
  }, [isDrawing, revealedCount]);

  const changePlayerCount = (newCount) => {
    if (isDrawing || newCount < MIN_PLAYERS || newCount > MAX_PLAYERS) return;

    setPlayerCount(newCount);
    setCards(null);
    setRevealedCount(0);
  };

  const startDraw = () => {
    if (isDrawing) return;

    setCards(dealCards(playerCount));
    setRevealedCount(0);
  };

  return {
    playerCount,
    cards,
    revealedCount,
    isDrawing,
    isDone,
    changePlayerCount,
    startDraw,
  };
};

export default useDraw;
