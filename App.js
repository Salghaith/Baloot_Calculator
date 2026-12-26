import AppLoading from "expo-app-loading";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SettingsProvider } from "./src/context/SettingsContext";
import useAppFonts from "./src/hooks/useAppFonts";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <RootNavigator />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
