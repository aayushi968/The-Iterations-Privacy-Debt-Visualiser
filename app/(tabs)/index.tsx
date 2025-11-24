// app/(tabs)/index.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import LottieView from "lottie-react-native";
import { PieChart } from "react-native-gifted-charts";
import { Link } from "expo-router";

export default function HomeScreen() {
  const pieData = [
    { value: 35, color: "#4CAF50", text: "Low" },
    { value: 40, color: "#FFC107", text: "Medium" },
    { value: 25, color: "#F44336", text: "High" },
  ];

  return (
    <ScrollView style={styles.container}>
      <LottieView
        source={require("../../assets/animations/low.json")}
        autoPlay
        loop
        style={{ height: 200 }}
      />

      <Text style={styles.title}>Privacy Debt Visualiser</Text>
      <Text style={styles.subtitle}>
        Visualise your privacy risk, learn why it matters, and reduce your privacy debt.
      </Text>

      <View style={styles.chartBox}>
        <Text style={styles.sectionTitle}>Privacy Debt Levels</Text>
        <PieChart data={pieData} radius={90} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>What is Privacy Debt?</Text>
        <Text style={styles.cardText}>
          Privacy Debt is the accumulated risk from unsafe habits — weak passwords,
          oversharing, unchecked app permissions, and careless links. Like financial
          debt, it grows silently unless you act.
        </Text>
      </View>

      {/* navigate to quiz (relative path since this file is in (tabs) folder) */}
      <Link href="/(tabs)/quiz" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Calculate My Privacy Score</Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8f8f8" },
  title: { fontSize: 28, fontWeight: "700", textAlign: "center", marginTop: 8 },
  subtitle: { textAlign: "center", color: "#444", marginBottom: 16 },
  chartBox: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
    alignItems: "center",
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  cardText: { color: "#333" },
  button: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 40,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
