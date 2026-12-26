import { SUITS } from "../constants/draw";
import { DRAW_PENALTIES } from "../constants/strings";

/** Returns a shuffled copy of a list (Fisher-Yates), fair to every order. */
export const shuffle = (list) => {
  const shuffled = [...list];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Deals one card to each player. Up to four players get a jack, each of a
 * different suit, and everyone else gets a penalty for being out of the game.
 */
export const dealCards = (playerCount) => {
  const jacks = shuffle(SUITS)
    .slice(0, playerCount)
    .map((suit) => ({ suit }));
  const penalties = shuffle(DRAW_PENALTIES)
    .slice(0, playerCount - jacks.length)
    .map((penalty) => ({ penalty }));

  return shuffle([...jacks, ...penalties]);
};

/**
 * Returns where each player sits, clockwise from the top, as coordinates
 * between -1 and 1: on the corners of a triangle for two or three players, of a
 * diamond for four, and around a circle for more.
 */
export const getSeats = (playerCount) => {
  if (playerCount <= 3) {
    const corners = [
      { x: 0, y: -0.9 },
      { x: 0.95, y: 0.75 },
      { x: -0.95, y: 0.75 },
    ];
    return playerCount === 2 ? corners.slice(1) : corners;
  }

  // With four players, a circle's points are the corners of a diamond.
  return Array.from({ length: playerCount }, (_, index) => {
    const angle = (index / playerCount) * 2 * Math.PI;
    return { x: Math.sin(angle), y: -Math.cos(angle) };
  });
};

/** Returns the size of a card, small enough for all of them to fit. */
export const getCardSize = (playerCount) => {
  if (playerCount <= 4) return { width: 84, height: 116 };
  if (playerCount <= 7) return { width: 60, height: 82 };
  if (playerCount <= 10) return { width: 50, height: 66 };
  return { width: 38, height: 50 };
};
