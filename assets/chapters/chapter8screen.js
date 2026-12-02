import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  TouchableHighlight,
  FlatList,
  Alert,
  StyleSheet,
} from "react-native";

// Dumb Component (ຮັບຂໍ້ມູນຜ່ານ props)
function Greeting({ name }) {
  return (
    <View style={styles.dumbBox}>
      <Text style={styles.dumbText}>ສະບາຍດີ, {name} (Dumb Component)</Text>
    </View>
  );
}

const listData = ["Data Structures", "SQL", "C++", "Java", "Python", "React Native"];

export default function Chapter8Screen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ບົດທີ 8: UI Components & FlatList</Text>

      {/* 8.1 ActivityIndicator */}
      <View style={styles.card}>
        {loading ? (
          <View style={styles.rowCenter}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={{ marginLeft: 10 }}>Loading...</Text>
          </View>
        ) : (
          <Text style={styles.loadedText}>Content Loaded Successfully!</Text>
        )}
      </View>

      {/* 8.3 Dumb Component */}
      <Greeting name="Rahul" />

      {/* 8.4 TouchableHighlight */}
      <TouchableHighlight
        style={styles.touchable}
        underlayColor="#67c904"
        onPress={() => Alert.alert("TouchableHighlight", "Click Me pressed!")}
      >
        <Text style={styles.touchableText}>Click Me (TouchableHighlight)</Text>
      </TouchableHighlight>

      {/* 8.5 FlatList */}
      <Text style={styles.subTitle}>FlatList Subjects:</Text>
      <FlatList
        data={listData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listText}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 16 },
  title: { fontSize: 18, fontWeight: "700", color: "#0369a1", marginBottom: 12 },
  subTitle: { fontSize: 15, fontWeight: "600", marginTop: 14, marginBottom: 6 },
  card: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  rowCenter: { flexDirection: "row", alignItems: "center" },
  loadedText: { color: "#15803d", fontWeight: "700" },
  dumbBox: {
    backgroundColor: "#dcfce7",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  dumbText: { color: "#166534", fontWeight: "600", textAlign: "center" },
  touchable: {
    backgroundColor: "#4287f5",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  touchableText: { color: "#ffffff", fontWeight: "700", fontSize: 15 },
  listItem: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#0284c7",
  },
  listText: { fontSize: 15 },
});