import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";

/**
 * Uses @react-native-community/slider installed via `expo install ...`
 * The Slider component is imported dynamically and typed as any to avoid missing type declarations.
 */

type MCOption = 0 | 1 | 2; // Rare / Sometimes / Often

export default function QuizScreen() {
  const [answers, setAnswers] = useState<Record<number, MCOption | number>>({});

  const questions: { q: string; type: "mc" | "slider" }[] = [
    { q: "Do you reuse passwords across accounts?", type: "mc" },
    { q: "Do you click links from unknown senders?", type: "mc" },
    { q: "Do you share personal info on social media?", type: "mc" },
    { q: "Do you skip reviewing app permissions?", type: "mc" },
    { q: "Do you install apps from unknown sources?", type: "mc" },
    { q: "Do you avoid using Two-Factor Authentication (2FA)?", type: "mc" },
    { q: "Do you keep Bluetooth/WiFi on in public?", type: "mc" },
    { q: "Do you save passwords in plain notes?", type: "mc" },
    { q: "Do you stay signed in on shared/public devices?", type: "mc" },
    { q: "How many social media apps do you actively use?", type: "slider" },
  ];

  const setMC = (index: number, val: MCOption) => {
    setAnswers(prev => ({ ...prev, [index]: val }));
  };

  const setSliderVal = (index: number, val: number) => {
    setAnswers(prev => ({ ...prev, [index]: val }));
  };

  // Convert answers to a total score: mc 0/1/2 used directly, slider (0..10) mapped to 0..2
  const calculateTotal = () => {
    let total = 0;
    for (let i = 0; i < questions.length; i++) {
      const a = answers[i];
      if (a === undefined || a === null) continue;
      if (questions[i].type === "mc") {
        total += Number(a); // 0/1/2
      } else {
        // slider mapping: 0-3 =>0, 4-7 =>1, 8-10 =>2
        const sliderVal = Number(a);
        if (sliderVal <= 3) total += 0;
        else if (sliderVal <= 7) total += 1;
        else total += 2;
      }
    }
    return total;
  };

  const onSubmit = () => {
    const total = calculateTotal();
    // push as object to avoid strict literal type issues
    router.push({ pathname: "/(tabs)/score", params: { value: String(total) } });
  };

  // dynamic import of slider (typed as any to avoid TS declare issues if types missing)
  const SliderComp: any = (() => {
    try {
      // prefer static import if installed and types exist, but dynamic require works too
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      return require("@react-native-community/slider").default;
    } catch {
      return null;
    }
  })();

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
                <Text style={[styles.optText, answers[idx] === 0 ? { color: "#fff" } : { color: "#000" }]}>Rare</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.opt, answers[idx] === 1 && styles.selectedOpt]}
                onPress={() => setMC(idx, 1)}
              >
                <Text style={[styles.optText, answers[idx] === 1 ? { color: "#fff" } : { color: "#000" }]}>Sometimes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.opt, answers[idx] === 2 && styles.selectedOpt]}
                onPress={() => setMC(idx, 2)}
              >
                <Text style={[styles.optText, answers[idx] === 2 ? { color: "#fff" } : { color: "#000" }]}>Often</Text>
              </TouchableOpacity>
            </View>
          )}

          {item.type === "slider" && (
            <View style={{ marginTop: 8 }}>
              <Text style={{ marginBottom: 6 }}>Use slider (0 = none, 10 = many):</Text>
              {SliderComp ? (
                <SliderComp
                  minimumValue={0}
                  maximumValue={10}
                  step={1}
                  value={typeof answers[idx] === "number" ? (answers[idx] as number) : 0}
                  onValueChange={(v: number) => setSliderVal(idx, v)}
                  style={{ width: "100%", height: 40 }}
                  minimumTrackTintColor="#FF6B6B"
                  maximumTrackTintColor="#ccc"
                />
              ) : (
                <Text style={{ color: "#999", fontStyle: "italic" }}>
                  Install @react-native-community/slider to use the slider.
                </Text>
              )}
              <Text style={{ marginTop: 6 }}>Selected: {answers[idx] ?? 0}</Text>
            </View>
          )}
        </View>
      ))}

      <TouchableOpacity style={styles.submit} onPress={onSubmit}>
        <Text style={styles.submitText}>Calculate Score</Text>
      </TouchableOpacity>
    </ScrollView>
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
  optText: { fontWeight: "700" },
  submit: { backgroundColor: "#111", padding: 14, borderRadius: 12, marginTop: 12, alignItems: "center" },
  submitText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
