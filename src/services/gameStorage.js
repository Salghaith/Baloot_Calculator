import AsyncStorage from "@react-native-async-storage/async-storage";

// Changing this key would lose the saved game of existing users.
const ROUNDS_KEY = "storedData";
const GAME_ID_KEY = "currentGameId";

export const saveRounds = async (rounds) => {
  try {
    await AsyncStorage.setItem(ROUNDS_KEY, JSON.stringify(rounds));
  } catch (error) {
    console.log("Error saving data:", error);
  }
};

/** Returns the saved rounds, or null if there are none or they can't be read. */
export const loadRounds = async () => {
  try {
    const storedRounds = await AsyncStorage.getItem(ROUNDS_KEY);
    return storedRounds ? JSON.parse(storedRounds) : null;
  } catch (error) {
    console.log("Error loading data:", error);
    return null;
  }
};

export const saveGameId = async (gameId) => {
  try {
    await AsyncStorage.setItem(GAME_ID_KEY, gameId);
  } catch (error) {
    console.log("Error saving game id:", error);
  }
};

/** Returns the id of the current game, or null if it doesn't have one yet. */
export const loadGameId = async () => {
  try {
    return await AsyncStorage.getItem(GAME_ID_KEY);
  } catch (error) {
    console.log("Error loading game id:", error);
    return null;
  }
};

export const clearCurrentGame = async () => {
  try {
    await AsyncStorage.multiRemove([ROUNDS_KEY, GAME_ID_KEY]);
  } catch (error) {
    console.log("Error clearing storage:", error);
  }
};
