import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

import Signin from "../screens/Signin";
import Signup from "../screens/Signup";

export default function AuthStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Signin"
        component={Signin}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Signup"
        component={Signup}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
