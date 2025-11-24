// app/(tabs)/score.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import LottieView from "lottie-react-native";

export default function ScoreScreen() {
  const params = useLocalSearchParams();
  const raw = params.value ?? params.score ?? "0";
  const total = Number(raw);

  // Choose animation & text based on total
  // thresholds chosen relative to max possible:
  // - Here we had 9 MC questions (0..2 each) => max 18 plus slider 2 => max 20
  // thresholds:
  // 0..6  => low (secure)
  // 7..13 => medium
  // 14..20 => high
  let animation = require("../../assets/animations/low.json");
  let title = "Low Risk — You are relatively secure";
  let color = "#4CAF50";
  let precautions: string[] = [
    "Keep using strong unique passwords",
    "Keep software updated",
    "Continue safe browsing habits",
  ];

  if (total >= 7 && total <= 13) {
    animation = require("../../assets/animations/medium.json");
    title = "Medium Risk — Improve privacy habits";
    color = "#FFC107";
    precautions = [
      "Enable 2FA on important accounts",
      "Review and revoke unnecessary app permissions",
      "Avoid clicking unknown links",
      "Use a password manager",
    ];
  } else if (total >= 14) {
    animation = require("../../assets/animations/high.json");
    title = "High Risk — Action required";
    color = "#F44336";
    precautions = [
      "Change passwords immediately to unique strong ones",
      "Turn on 2FA everywhere possible",
      "Stop using unsafe public WiFi for sensitive tasks",
      "Remove risky apps and uninstall unknown sources",
      "Do not store passwords in plain notes",
    ];
  }

  return (
    <ScrollView style={styles.container}>
      <LottieView source={animation} autoPlay loop style={{ height: 220 }} />

      <Text style={[styles.title, { color }]}>{title}</Text>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreLabel}>Privacy Debt Score</Text>
        <Text style={[styles.scoreValue, { color }]}>{total} / 20</Text>
      </View>

      <Text style={styles.precautionTitle}>Precautions & Next Steps</Text>

      {precautions.map((p, i) => (
        <View key={i} style={styles.pointBox}>
          <Text style={styles.point}>• {p}</Text>
        </View>
      ))}

      <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/")}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fafafa" },
  title: { fontSize: 20, fontWeight: "700", textAlign: "center", marginVertical: 8 },
  scoreBox: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 12,
    marginVertical: 12,
    alignItems: "center",
    elevation: 3,
  },
  scoreLabel: { fontSize: 14, color: "#666" },
  scoreValue: { fontSize: 36, fontWeight: "800" },
  precautionTitle: { fontSize: 18, fontWeight: "700", marginTop: 8 },
  pointBox: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginTop: 8 },
  point: { fontSize: 15 },
  backBtn: { marginTop: 18, backgroundColor: "#111", padding: 14, borderRadius: 12, alignItems: "center" },
  backText: { color: "#fff", fontWeight: "700" },
});
