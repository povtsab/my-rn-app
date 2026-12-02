import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  Alert,
  TouchableOpacity,
} from "react-native";

const sampleItems = [
  { id: 1, item: "Item 1", price: "10" },
  { id: 2, item: "Item 2", price: "20" },
  { id: 3, item: "Item 3", price: "30" },
  { id: 4, item: "Item 4", price: "40" },
  { id: 5, item: "Item 5", price: "50" },
  { id: 6, item: "Item 6", price: "60" },
];

export default function Chapter7Screen() {
  const [activeTab, setActiveTab] = useState("Home");

  const onPressButton = () => {
    Alert.alert("Hello React Native", "Button pressed in Chapter 7!");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>ບົດທີ 7: Introduction & ScrollView</Text>

      {/* ຕົວຢ່າງ StyleSheet + View + Text */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>First React Native App</Text>
      </View>

      {/* ຕົວຢ່າງ Button + Alert */}
      <View style={styles.section}>
        <Button title="Press Me" color="#0284c7" onPress={onPressButton} />
      </View>

      {/* ຈຳລອງ Tab / Drawer Switch ແບບງ່າຍເພື່ອເບິ່ງໜ້າຕາ */}
      <View style={styles.tabRow}>
        {["Home", "Notifications", "Settings"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={activeTab === tab ? styles.tabTextActive : styles.tabText}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.tabInfo}>Active Screen: {activeTab}</Text>

      {/* ຕົວຢ່າງ ScrollView */}
      <Text style={styles.subTitle}>ScrollView Items:</Text>
      {sampleItems.map((row) => (
        <View key={row.id} style={styles.summary}>
          <Text style={styles.summaryText}>
            {row.item} <Text style={styles.amount}>${row.price}</Text>
          </Text>
          <Button
            title="Order"
            color="#eab308"
            onPress={() => Alert.alert("Order", `Ordered ${row.item}`)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 18, fontWeight: "700", color: "#0369a1", marginBottom: 12 },
  subTitle: { fontSize: 16, fontWeight: "600", marginTop: 14, marginBottom: 8 },
  banner: {
    backgroundColor: "#008000",
    padding: 18,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  bannerText: { color: "#ffffff", fontSize: 16, fontWeight: "700" },
  section: { marginBottom: 12 },
  tabRow: { flexDirection: "row", gap: 8, marginTop: 6 },
  tabBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: "#e2e8f0",
    borderRadius: 8,
    alignItems: "center",
  },
  tabBtnActive: { backgroundColor: "#0284c7" },
  tabText: { color: "#0f172a", fontWeight: "600" },
  tabTextActive: { color: "#ffffff", fontWeight: "700" },
  tabInfo: { marginTop: 8, fontSize: 14, color: "#334155" },
  summary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  summaryText: { fontSize: 16, fontWeight: "600" },
  amount: { color: "#c2185b", fontWeight: "700" },
});