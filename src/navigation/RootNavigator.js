import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import { useSettings } from "../context/SettingsContext";
import CalcScreen from "../screens/CalcScreen";
import DrawScreen from "../screens/DrawScreen";
import HistoryScreen from "../screens/HistoryScreen";
import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

const RootNavigator = ({ onReady }) => {
  const { colors } = useSettings();

  // Without this, dark themes flash white while moving between screens.
  const navigationTheme = {
    ...DefaultTheme,
    dark: colors.isDark,
    colors: { ...DefaultTheme.colors, background: colors.background },
  };

  return (
    <NavigationContainer theme={navigationTheme} onReady={onReady}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
        <Stack.Screen name={ROUTES.CALCULATOR} component={CalcScreen} />
        <Stack.Screen name={ROUTES.DRAW} component={DrawScreen} />
        <Stack.Screen name={ROUTES.HISTORY} component={HistoryScreen} />
        <Stack.Screen name={ROUTES.SETTINGS} component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
