import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Chapter9Screen() {
  // 9.1 AsyncStorage state
  const [storedName, setStoredName] = useState("");

  // 9.2 Button counter state
  const [count, setCount] = useState(0);

  // 9.3 TextInput state
  const [inputName, setInputName] = useState("");

  const saveData = async () => {
    try {
      await AsyncStorage.setItem("username", inputName || "Rahul");
      Alert.alert("Saved", "Data saved to AsyncStorage!");
    } catch (e) {
      console.error(e);
    }
  };

  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem("username");
      if (value !== null) {
        setStoredName(value);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>ບົດທີ 9: AsyncStorage, Input & Pressable</Text>

      {/* 9.3 TextInput */}
      <View style={styles.box}>
        <Text style={styles.label}>9.3 TextInput:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Name"
          value={inputName}
          onChangeText={(text) => setInputName(text)}
        />
        <Text style={styles.resultText}>Your name is: {inputName}</Text>
      </View>

      {/* 9.1 AsyncStorage */}
      <View style={styles.box}>
        <Text style={styles.label}>9.1 AsyncStorage:</Text>
        <View style={styles.btnGap}>
          <Button title="Save Name" onPress={saveData} />
        </View>
        <Button title="Get Name" color="#0d9488" onPress={getData} />
        <Text style={styles.resultText}>Stored Name: {storedName}</Text>
      </View>

      {/* 9.2 Button Counter */}
      <View style={styles.box}>
        <Text style={styles.label}>9.2 Button Counter: {count}</Text>
        <Button title="Click Me (+1)" onPress={() => setCount(count + 1)} />
      </View>

      {/* 9.4 Pressable */}
      <Pressable
        style={styles.pressableBtn}
        onPress={() => Alert.alert("Pressable", "Pressed!")}
      >
        <Text style={styles.pressableText}>Press Me (Pressable)</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 18, fontWeight: "700", color: "#0369a1", marginBottom: 12 },
  box: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: { fontSize: 15, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#16a34a",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 8,
  },
  resultText: { fontSize: 15, color: "#15803d", fontWeight: "600", marginTop: 6 },
  btnGap: { marginBottom: 8 },
  pressableBtn: {
    backgroundColor: "#7c3aed",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  pressableText: { color: "#ffffff", fontWeight: "700", fontSize: 16 },
});