import React, { useState } from "react";
import { View, Text, Button, Switch, Alert, StyleSheet } from "react-native";

export default function Chapter10Screen() {
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => {
    setIsEnabled((previousState) => !previousState);
  };

  const showAlert = () => {
    Alert.alert("Alert API", "How are you?", [
      { text: "CANCEL", onPress: () => console.log("Cancel Pressed"), style: "cancel" },
      { text: "OK", onPress: () => console.log("OK Pressed") },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ບົດທີ 10: Alert API & Switch</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Alert API:</Text>
        <Button title="Show Alert" onPress={showAlert} />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Switch Component: {isEnabled ? "ON" : "OFF"}
        </Text>
        <Switch
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isEnabled ? "#0284c7" : "#f4f3f4"}
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 16 },
  title: { fontSize: 18, fontWeight: "700", color: "#0369a1", marginBottom: 16 },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 14,
    alignItems: "center",
  },
  label: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
});