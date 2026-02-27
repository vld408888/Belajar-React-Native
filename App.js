import React, { useEffect } from "react";
import { AppState } from "react-native";
import MainStackNavigator from "./src/navigation";
import * as NavigationBar from "expo-navigation-bar";
import { StatusBar } from "expo-status-bar";

export default function App() {
  useEffect(() => {
    const applyNavConfig = async () => {
      try {
        await NavigationBar.setVisibilityAsync("hidden");
        await NavigationBar.setBehaviorAsync("overlay-swipe");
        await NavigationBar.setBackgroundColorAsync("transparent");
      } catch (e) {
        console.warn("NavBar config error:", e);
      }
    };

    // pertama kali app jalan
    applyNavConfig();

    // tiap kali state app berubah (resume dari background/task manager)
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        setTimeout(applyNavConfig, 50); // kasih jeda dikit biar stabil
      }
    });

    return () => sub.remove();
  }, []);

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        style="light"
      />
      <MainStackNavigator />
    </>
  );
}