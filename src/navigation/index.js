import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

import SplashScreen from "../screens/SplashScreen";
import AppScreen from "./app";
import AuthScreen from "./auth";

export default function MainStackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splashscreen">
        <Stack.Screen
          name="Splashscreen"
          component={SplashScreen}
          options={{ headerShown: false }}
          headerMode="none"
        />
        <Stack.Screen
          name="AuthScreen"
          component={AuthScreen}
          options={{ headerShown: false }}
          headerMode="none"
        />
        <Stack.Screen
          name="AppScreen"
          component={AppScreen}
          options={{ headerShown: false }}
          headerMode="none"
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
