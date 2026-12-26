import AsyncStorage from "@react-native-async-storage/async-storage";

import { DEFAULT_SETTINGS } from "../constants/settings";

const STORAGE_KEY = "settings";

export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.log("Error saving settings:", error);
  }
};

/** Returns the saved settings, using the default of any that is missing. */
export const loadSettings = async () => {
  try {
    const storedSettings = await AsyncStorage.getItem(STORAGE_KEY);
    return { ...DEFAULT_SETTINGS, ...JSON.parse(storedSettings) };
  } catch (error) {
    console.log("Error loading settings:", error);
    return DEFAULT_SETTINGS;
  }
};
