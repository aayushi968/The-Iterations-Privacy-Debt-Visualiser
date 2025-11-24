// app/(tabs)/quiz.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Slider from "@react-native-community/slider";
import { router } from "expo-router";

/**
 * Scoring logic:
 * - For multiple-choice Rare / Sometimes / Often => values 0 / 1 / 2
 * - For the slider (how many social apps) => value 0..10 normalized to 0..2 by:
 *     sliderScore = Math.min(2, Math.ceil((sliderValue / 10) * 2))
 *
 * Final total = sum of all question scores
 * We'll use thresholds (example):
 *   total <= 6   => Low Risk
 *   total <= 12  => Medium Risk
 *   total > 12   => High Risk
 */

type MCOption = 0 | 1 | 2;

export default function QuizScreen() {
  const [answers, setAnswers] = useState<Record<number, MCOption | number>>({});

  // Questions array: type 'mc' is multiple-choice (rare/sometimes/often),
  // type 'slider' is the special slider question (0..10).
  const questions: { q: string; type: "mc" | "slider" }[] = [
    { q: "Do you reuse passwords across accounts?", type: "mc" },
    { q: "Do you click links from unknown senders?", type: "mc" },
    { q: "Do you share personal info on social media?", type: "mc" },
    { q: "Do you skip reviewing app permissions?", type: "mc" },
    { q: "Do you install apps from unknown sources?", type: "mc" },
    { q: "Do you avoid using Two-Factor Authentication (2FA)?", type: "mc" },
    { q: "Do you keep Bluetooth/WiFi on in public?", type: "mc" },
    { q: "Do you save passwords in plain notes?", type: "mc" },
    { q: "Do you log in to shared/public devices and stay signed in?", type: "mc" },
    { q: "How many social media apps do you actively use?", type: "slider" }, // special slider
  ];

  const setMC = (index: number, val: MCOption) => {
    setAnswers(prev => ({ ...prev, [index]: val }));
  };

  const setSliderVal = (index: number, val: number) => {
    setAnswers(prev => ({ ...prev, [index]: val }));
  };

  const calculateScore = () => {
    // convert answers to numeric scores
    let total = 0;
    for (let i = 0; i < questions.length; i++) {
      const a = answers[i];
      if (a === undefined || a === null) {
        // unanswered => treat as lowest risk (0)
        continue;
      }
      if (questions[i].type === "mc") {
        // MC options already 0/1/2
        total += Number(a);
      } else {
        // slider (0..10) -> map to 0..2
        const sliderVal = Number(a);
        // Map: 0-3 =>0, 4-7 =>1, 8-10 =>2 (you can adjust)
        let sliderScore: number;
        if (sliderVal <= 3) sliderScore = 0;
        else if (sliderVal <= 7) sliderScore = 1;
        else sliderScore = 2;
        total += sliderScore;
      }
    }

    // push to score screen as query param
    router.push(`/score?value=${total}`);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Privacy Debt Questionnaire</Text>
      <Text style={styles.subtitle}>Pick Rare / Sometimes / Often for most questions. Use slider for the social apps question.</Text>

      {questions.map((item, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.question}>{idx + 1}. {item.q}</Text>

          {item.type === "mc" && (
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.opt, answers[idx] === 0 && styles.selectedOpt]}
                onPress={() => setMC(idx, 0)}
              >
                <Text style={styles.optText}>Rare</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.opt, answers[idx] === 1 && styles.selectedOpt]}
                onPress={() => setMC(idx, 1)}
              >
                <Text style={styles.optText}>Sometimes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.opt, answers[idx] === 2 && styles.selectedOpt]}
                onPress={() => setMC(idx, 2)}
              >
                <Text style={styles.optText}>Often</Text>
              </TouchableOpacity>
            </View>
          )}

          {item.type === "slider" && (
            <View style={{ marginTop: 8 }}>
              <Text style={{ marginBottom: 6 }}>Use slider (0 = none, 10 = many):</Text>
              <SliderBlock
                value={typeof answers[idx] === "number" ? (answers[idx] as number) : 0}
                onChange={(v: number) => setSliderVal(idx, v)}
              />
              <Text style={{ marginTop: 6 }}>Selected: {answers[idx] ?? 0}</Text>
            </View>
          )}
        </View>
      ))}

      <TouchableOpacity style={styles.submit} onPress={calculateScore}>
        <Text style={styles.submitText}>Calculate Score</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/**
 * Small slider block component (simple wrapper)
 * typed param v: number
 */
function SliderBlock({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  // import inside file to avoid type issues if package isn't installed yet
  const SliderComp = require("@react-native-community/slider").default;
  return (
    <SliderComp
      minimumValue={0}
      maximumValue={10}
      step={1}
      value={value}
      onValueChange={(v: number) => onChange(v)}
      style={{ width: "100%", height: 40 }}
      minimumTrackTintColor="#FF6B6B"
      maximumTrackTintColor="#ccc"
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fafafa" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 6 },
  subtitle: { color: "#555", marginBottom: 12 },
  card: { backgroundColor: "#fff", padding: 14, borderRadius: 12, marginBottom: 12, elevation: 2 },
  question: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  opt: { flex: 1, marginHorizontal: 6, padding: 12, borderRadius: 8, backgroundColor: "#e6e6e6", alignItems: "center" },
  selectedOpt: { backgroundColor: "#4a90e2" },
  optText: { color: "#fff", fontWeight: "700" },
  submit: { backgroundColor: "#111", padding: 14, borderRadius: 12, marginTop: 12, alignItems: "center" },
  submitText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
