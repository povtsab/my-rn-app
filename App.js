import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  Switch,
  Pressable,
  TouchableHighlight,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  FlatList,
  Alert,
  StyleSheet,
} from "react-native";

function Greeting({ name }) {
  return (
    <View style={styles.dumbBox}>
      <Text style={styles.dumbText}>Hello, {name} (Dumb Component)</Text>
    </View>
  );
}

export default function App() {
  const [chapter, setChapter] = useState(7);

  // ບົດທີ 7 state
  const [activeTab, setActiveTab] = useState("Home");

  // ບົດທີ 8 state
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  // ບົດທີ 9 state
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [count, setCount] = useState(0);

  // ບົດທີ 10 state
  const [isEnabled, setIsEnabled] = useState(false);

  const items = [
    { id: 1, item: "Item 1", price: "10" },
    { id: 2, item: "Item 2", price: "20" },
    { id: 3, item: "Item 3", price: "30" },
    { id: 4, item: "Item 4", price: "40" },
  ];

  const subjects = ["Data Structures", "STL", "C++", "Java", "Python", "React Native"];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      {/* ແຖບເລືອກບົດທີ 7 - 10 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>React Native (ບົດທີ 7 - 10)</Text>
        <View style={styles.navRow}>
          {[7, 8, 9, 10].map((num) => (
            <TouchableOpacity
              key={num}
              style={[styles.navBtn, chapter === num && styles.navBtnActive]}
              onPress={() => setChapter(num)}
            >
              <Text style={[styles.navText, chapter === num && styles.navTextActive]}>
                ບົດທີ {num}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ບົດທີ 7: Introduction & ScrollView */}
      {chapter === 7 && (
        <ScrollView style={styles.body} contentContainerStyle={styles.pad}>
          <View style={styles.banner}>
            <Text style={styles.bannerText}>First React Native App</Text>
          </View>

          <Button
            title="Press Me"
            color="#0284c7"
            onPress={() => Alert.alert("Chapter 7", "Button Pressed!")}
          />

          <View style={styles.tabRow}>
            {["Home", "Notifications", "Settings"].map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.tabBtn, activeTab === t && styles.tabBtnActive]}
                onPress={() => setActiveTab(t)}
              >
                <Text style={{ color: activeTab === t ? "#fff" : "#0f172a", fontWeight: "600" }}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.infoText}>Current Tab: {activeTab}</Text>

          {items.map((row) => (
            <View key={row.id} style={styles.cardRow}>
              <Text style={{ fontSize: 16, fontWeight: "600" }}>
                {row.item} <Text style={{ color: "#c2185b" }}>${row.price}</Text>
              </Text>
              <Button
                title="Order"
                color="#eab308"
                onPress={() => Alert.alert("Order", `Ordered ${row.item}`)}
              />
            </View>
          ))}
        </ScrollView>
      )}

      {/* ບົດທີ 8: ActivityIndicator, Dumb Component, TouchableHighlight & FlatList */}
      {chapter === 8 && (
        <View style={[styles.body, styles.pad]}>
          <View style={styles.card}>
            {loading ? (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#2563eb" />
                <Text style={{ marginLeft: 10 }}>Loading...</Text>
              </View>
            ) : (
              <Text style={{ color: "#15803d", fontWeight: "700" }}>
                Content Loaded Successfully!
              </Text>
            )}
          </View>

          <Greeting name="Rahul" />

          <TouchableHighlight
            style={styles.highlightBtn}
            underlayColor="#67c904"
            onPress={() => Alert.alert("TouchableHighlight", "Click Me pressed!")}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Click Me (TouchableHighlight)</Text>
          </TouchableHighlight>

          <Text style={styles.subTitle}>FlatList:</Text>
          <FlatList
            data={subjects}
            keyExtractor={(item, idx) => idx.toString()}
            renderItem={({ item }) => (
              <View style={styles.listCard}>
                <Text>{item}</Text>
              </View>
            )}
          />
        </View>
      )}

      {/* ບົດທີ 9: TextInput, Local Save/Get, Button Counter & Pressable */}
      {chapter === 9 && (
        <ScrollView style={styles.body} contentContainerStyle={styles.pad}>
          <View style={styles.card}>
            <Text style={styles.subTitle}>TextInput:</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Name"
              value={name}
              onChangeText={setName}
            />
            <Text style={styles.infoText}>Your name is: {name}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.subTitle}>Save / Get Name:</Text>
            <View style={{ marginBottom: 8 }}>
              <Button
                title="Save Name"
                onPress={() => {
                  setSavedName(name || "Rahul");
                  Alert.alert("Saved", "Name saved!");
                }}
              />
            </View>
            <Button
              title="Get Name"
              color="#0d9488"
              onPress={() => Alert.alert("Stored Name", savedName || "No data saved yet")}
            />
            <Text style={styles.infoText}>Stored Name: {savedName}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.subTitle}>Button Counter: {count}</Text>
            <Button title="Click Me (+1)" onPress={() => setCount(count + 1)} />
          </View>

          <Pressable
            style={styles.pressableBtn}
            onPress={() => Alert.alert("Pressable", "Pressed!")}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Press Me (Pressable)</Text>
          </Pressable>
        </ScrollView>
      )}

      {/* ບົດທີ 10: Alert API & Switch */}
      {chapter === 10 && (
        <View style={[styles.body, styles.pad]}>
          <View style={styles.card}>
            <Text style={styles.subTitle}>Alert API:</Text>
            <Button
              title="Show Alert"
              onPress={() =>
                Alert.alert("Alert API", "How are you?", [
                  { text: "CANCEL", style: "cancel" },
                  { text: "OK" },
                ])
              }
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.subTitle}>Switch: {isEnabled ? "ON" : "OFF"}</Text>
            <Switch
              trackColor={{ false: "#767577", true: "#81b0ff" }}
              thumbColor={isEnabled ? "#0284c7" : "#f4f3f4"}
              onValueChange={() => setIsEnabled((prev) => !prev)}
              value={isEnabled}
            />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0369a1" },
  header: { backgroundColor: "#0369a1", padding: 12 },
  headerTitle: { color: "#fff", fontSize: 17, fontWeight: "700", marginBottom: 8 },
  navRow: { flexDirection: "row", gap: 6 },
  navBtn: {
    flex: 1,
    backgroundColor: "#e0f2fe",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  navBtnActive: { backgroundColor: "#fff" },
  navText: { color: "#0369a1", fontWeight: "600", fontSize: 12 },
  navTextActive: { color: "#0f172a", fontWeight: "700" },
  body: { flex: 1, backgroundColor: "#f1f5f9" },
  pad: { padding: 14, paddingBottom: 30 },
  subTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8, color: "#0f172a" },
  infoText: { marginTop: 8, color: "#334155", fontWeight: "600" },
  banner: {
    backgroundColor: "#008000",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  bannerText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  tabRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  tabBtn: { flex: 1, padding: 10, backgroundColor: "#e2e8f0", borderRadius: 8, alignItems: "center" },
  tabBtnActive: { backgroundColor: "#0284c7" },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 10, marginBottom: 12 },
  dumbBox: { backgroundColor: "#dcfce7", padding: 10, borderRadius: 8, marginBottom: 10 },
  dumbText: { color: "#166534", fontWeight: "600", textAlign: "center" },
  highlightBtn: { backgroundColor: "#4287f5", padding: 12, borderRadius: 10, alignItems: "center" },
  listCard: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#16a34a",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
  },
  pressableBtn: { backgroundColor: "#7c3aed", padding: 14, borderRadius: 10, alignItems: "center" },
});