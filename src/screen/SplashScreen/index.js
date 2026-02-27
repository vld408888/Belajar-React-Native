import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const SplashScreen = () => {
  const [dummy, setDummy] = useState(null);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ini Adalah Home</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    width: "100%",
    height: "100%",
  },
  title: {
    color: "black",
  },
});

export default SplashScreen;
