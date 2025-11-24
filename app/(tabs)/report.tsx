import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import LottieView from "lottie-react-native";

export default function ReportScreen() {
  const params = useLocalSearchParams();
  const raw = params.value ?? params.score ?? "0";
  const total = Number(raw);

  // Risk evaluation
  let animation = require("../../assets/animations/low.json");
  let title = "Low Privacy Risk";
  let color = "#4CAF50";
  let description =
    "Your online habits show good awareness toward privacy. Keep following safe practices to maintain your low risk level.";
  let recommendations: string[] = [
    "Continue using strong passwords",
    "Review permissions regularly",
    "Stay cautious when browsing links",
  ];

  if (total >= 7 && total <= 13) {
    animation = require("../../assets/animations/medium.json");
    title = "Moderate Privacy Risk";
    color = "#FFC107";
    description =
      "Some of your online actions may expose you to privacy risks. Improving a few habits will significantly reduce your overall risk.";
    recommendations = [
      "Enable 2FA on most-used accounts",
      "Avoid clicking unknown links",
      "Check app permissions regularly",
      "Use secure WiFi networks only",
    ];
  } else if (total >= 14) {
    animation = require("../../assets/animations/high.json");
    title = "High Privacy Risk";
    color = "#F44336";
    description =
      "Your activity patterns indicate high privacy exposure. Taking action immediately can prevent potential data misuse.";
    recommendations = [
      "Change weak or reused passwords immediately",
      "Turn on Two-Factor Authentication",
      "Avoid public WiFi for payments/logins",
      "Uninstall unsafe third-party apps",
      "Do not store passwords in notes",
    ];
  }

  return (
    <ScrollView style={styles.container}>
      <LottieView source={animation} autoPlay loop style={{ height: 220 }} />

      <Text style={[styles.title, { color }]}>{title}</Text>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>Your Privacy Debt Score</Text>
        <Text style={[styles.scoreValue, { color }]}>{total} / 20</Text>
      </View>

      <Text style={styles.sectionTitle}>Summary</Text>
      <View style={styles.card}>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Text style={styles.sectionTitle}>Recommendations</Text>
      {recommendations.map((item, i) => (
        <View key={i} style={styles.listItem}>
          <Text style={styles.listText}>• {item}</Text>
        </View>
      ))}

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.push("/")}
      >
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fafafa", flex: 1 },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginVertical: 10 },
  scoreBox: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginVertical: 12,
    alignItems: "center",
    elevation: 3,
  },
  scoreLabel: { fontSize: 15, color: "#666" },
  scoreValue: { fontSize: 38, fontWeight: "800", marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginTop: 18 },
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 10, marginTop: 8 },
  description: { fontSize: 15, color: "#333", lineHeight: 22 },
  listItem: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginTop: 8 },
  listText: { fontSize: 15 },
  backBtn: {
    marginTop: 20,
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  backText: { color: "#fff", fontWeight: "700" },
});
