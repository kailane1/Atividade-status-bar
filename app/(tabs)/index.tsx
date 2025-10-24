import React, { useState } from "react";
import { Animated, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [hidden, setHidden] = useState(false);
  const fadeAnim = new Animated.Value(1);

  const toggleStatusBar = () => {
    Animated.timing(fadeAnim, {
      toValue: hidden ? 1 : 0,
      duration: 500,
      useNativeDriver: true,
    }).start();

    setHidden(!hidden);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#007AFF" 
        barStyle="dark-content"   
        hidden={hidden}
      />

      <Animated.View style={{ opacity: fadeAnim }}>
        <TouchableOpacity style={styles.button} onPress={toggleStatusBar}>
          <Text style={styles.buttonText}>
            {hidden ? "MOSTRAR BARRA DE STATUS" : "BARRA DE STATUS OCULTA"}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAF3FF", 
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
