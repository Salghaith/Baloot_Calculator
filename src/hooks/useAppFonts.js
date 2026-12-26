import {
  Changa_400Regular,
  Changa_500Medium,
  Changa_700Bold,
  Changa_800ExtraBold,
} from "@expo-google-fonts/changa";
import {
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
  Tajawal_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/tajawal";

/** Loads the app's fonts and returns whether they are ready to use. */
const useAppFonts = () => {
  const [fontsLoaded] = useFonts({
    Tajawal_400Regular,
    Tajawal_500Medium,
    Tajawal_700Bold,
    Tajawal_800ExtraBold,
    Changa_400Regular,
    Changa_500Medium,
    Changa_700Bold,
    Changa_800ExtraBold,
  });

  return fontsLoaded;
};

export default useAppFonts;
