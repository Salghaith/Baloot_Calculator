import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "gameHistory";

/** Returns the finished games, newest first. */
export const loadGames = async () => {
  try {
    const storedGames = await AsyncStorage.getItem(STORAGE_KEY);
    return storedGames ? JSON.parse(storedGames) : [];
  } catch (error) {
    console.log("Error loading history:", error);
    return [];
  }
};

// Updates run one after the other, so that quick changes can't overwrite
// each other's result.
let lastUpdate = Promise.resolve();

const updateGames = (getUpdatedGames) => {
  lastUpdate = lastUpdate.then(async () => {
    try {
      const storedGames = await AsyncStorage.getItem(STORAGE_KEY);
      const games = storedGames ? JSON.parse(storedGames) : [];
      const updatedGames = getUpdatedGames(games);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedGames));
    } catch (error) {
      console.log("Error saving history:", error);
    }
  });
  return lastUpdate;
};

/** Adds a finished game, replacing its previous version if there is one. */
export const saveGame = (game) =>
  updateGames((games) => [game, ...games.filter(({ id }) => id !== game.id)]);

export const removeGame = (gameId) =>
  updateGames((games) => games.filter(({ id }) => id !== gameId));
