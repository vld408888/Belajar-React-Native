import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

import SplashScreen from "../screens/SplashScreen";
import AppScreen from "./app";
import AuthScreen from "./auth";

export default function MainStackNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRoutName="Splashcreen">
                <Stack.screens
                    name="Splashscreen"
                    component={Splashcreen}
                    options={{ headerShown: false }}
                    headerMode="none"
                />
                 <Stack.screens
                    name="AuthScreen"
                    component={AuthScreen}
                    options={{ headerShown: false }}
                    headerMode="none"
                />
                <Steack.Screen
                    name="AppScreen"
                    component={AppScreen}
                    options={{ headerShown: false }}
                    headerMode="none"
                />
            </Steack.Navigator>
        <NavigationContainer>
    );gi