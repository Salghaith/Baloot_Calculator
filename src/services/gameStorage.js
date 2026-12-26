import AsyncStorage from "@react-native-async-storage/async-storage";

// Changing this key would lose the saved game of existing users.
const STORAGE_KEY = "storedData";

export const saveRounds = async (rounds) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(rounds));
  } catch (error) {
    console.log("Error saving data:", error);
  }
};

/** Returns the saved rounds, or null if there are none or they can't be read. */
export const loadRounds = async () => {
  try {
    const storedRounds = await AsyncStorage.getItem(STORAGE_KEY);
    return storedRounds ? JSON.parse(storedRounds) : null;
  } catch (error) {
    console.log("Error loading data:", error);
    return null;
  }
};

export const clearRounds = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log("Error clearing storage:", error);
  }
};
