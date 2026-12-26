import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SettingsProvider } from "./src/context/SettingsContext";
import useAppFonts from "./src/hooks/useAppFonts";
import RootNavigator from "./src/navigation/RootNavigator";

// The splash screen stays until the first screen is ready to be shown.
SplashScreen.preventAutoHideAsync();

export default function App() {
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <RootNavigator onReady={SplashScreen.hide} />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
