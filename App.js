import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  useFonts,
  Tajawal_400Regular,
  Tajawal_700Bold,
  Tajawal_800ExtraBold,
  Tajawal_500Medium,
} from "@expo-google-fonts/tajawal";
import {
  Changa_400Regular,
  Changa_700Bold,
  Changa_800ExtraBold,
  Changa_500Medium,
} from "@expo-google-fonts/changa";
import AppLoading from "expo-app-loading";
import HomeScreen from "./src/screens/HomeScreen";
import CalcScreen from "./src/screens/CalcScreen";

const Stack = createStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    // Tajawal Fonts
    Tajawal_400Regular,
    Tajawal_700Bold,
    Tajawal_800ExtraBold,
    Tajawal_500Medium,

    // Changa Fonts
    Changa_400Regular,
    Changa_700Bold,
    Changa_800ExtraBold,
    Changa_500Medium,
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Calculator" component={CalcScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
