import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import CalcScreen from "../screens/CalcScreen";
import HomeScreen from "../screens/HomeScreen";
import { ROUTES } from "./routes";

const Stack = createStackNavigator();

const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Stack.Screen name={ROUTES.CALCULATOR} component={CalcScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default RootNavigator;
