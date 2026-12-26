import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { DEFAULT_SETTINGS, NUMERALS, TEXT_SIZES } from "../constants/settings";
import { FONTS, THEMES } from "../constants/theme";
import { loadSettings, saveSettings } from "../services/settingsStorage";
import { convertToArabicNumbers } from "../utils/numbers";

const SettingsContext = createContext(null);

/** Loads the user's preferences and shares them with the whole app. */
export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    loadSettings().then(setSettings);
  }, []);

  const value = useMemo(() => {
    if (!settings) return null;

    const isArabic = settings.numerals === NUMERALS.arabic;

    return {
      settings,
      colors: THEMES[settings.theme] ?? THEMES[DEFAULT_SETTINGS.theme],
      textScale: TEXT_SIZES[settings.textSize] ?? 1,
      // Changa's Arabic numerals are hard to read.
      numberFont: isArabic ? FONTS.tajawalMedium : FONTS.changaRegular,
      /** Turns a number, or text with numbers, into the chosen numerals. */
      formatNumber: (number) =>
        isArabic ? convertToArabicNumbers(String(number)) : String(number),
      updateSetting: (name, newValue) => {
        const updatedSettings = { ...settings, [name]: newValue };
        setSettings(updatedSettings);
        saveSettings(updatedSettings);
      },
    };
  }, [settings]);

  // Wait for the preferences, so the app never flashes the wrong theme.
  if (!value) return null;

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
