import { StatusBar } from "expo-status-bar";
import MainStackNavigator from "./src/navigation";

export default function App() {
  return (
    <>
      <StatusBar translucent backgroundColor="transparent" style="light" />
      <MainStackNavigator />
    </>
  );
}
