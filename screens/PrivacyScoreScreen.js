import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function PrivacyScoreScreen() {
  const [inputs, setInputs] = useState({
    locationAccess: "",
    cameraAccess: "",
    weakPassword: "",
    reusedPassword: "",
  });

  const [score, setScore] = useState(null);
  const [level, setLevel] = useState("");
  const [preventions, setPreventions] = useState([]);

  const handleCalculate = () => {
    let s = 0;

    if (inputs.locationAccess === "yes") s += 20;
    if (inputs.cameraAccess === "yes") s += 20;
    if (inputs.weakPassword === "yes") s += 30;
    if (inputs.reusedPassword === "yes") s += 30;

    setScore(s);

    if (s < 30) {
      setLevel("Low Risk");
      setPreventions([
        "Enable 2FA on all accounts",
        "Use strong unique passwords",
        "Disable unnecessary app permissions",
      ]);
    } else if (s < 70) {
      setLevel("Medium Risk");
      setPreventions([
        "Review app permissions weekly",
        "Use a password manager",
        "Avoid reusing passwords",
      ]);
    } else {
      setLevel("High Risk");
      setPreventions([
        "Change all weak passwords immediately",
        "Turn off camera/mic access",
        "Regularly clear browser & app permissions",
      ]);
    }
  };

  const handleInput = (field, value) => {
    setInputs({ ...inputs, [field]: value.toLowerCase() });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Privacy Score Calculator</Text>

      {/* Inputs */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Location Access Allowed? (yes/no)</Text>
        <TextInput
          style={styles.input}
          placeholder="yes / no"
          onChangeText={(v) => handleInput("locationAccess", v)}
        />

        <Text style={styles.label}>Camera Access Allowed? (yes/no)</Text>
        <TextInput
          style={styles.input}
          placeholder="yes / no"
          onChangeText={(v) => handleInput("cameraAccess", v)}
        />

        <Text style={styles.label}>Weak Passwords Used? (yes/no)</Text>
        <TextInput
          style={styles.input}
          placeholder="yes / no"
          onChangeText={(v) => handleInput("weakPassword", v)}
        />

        <Text style={styles.label}>Reusing Passwords? (yes/no)</Text>
        <TextInput
          style={styles.input}
          placeholder="yes / no"
          onChangeText={(v) => handleInput("reusedPassword", v)}
        />
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.btn} onPress={handleCalculate}>
        <Text style={styles.btnText}>Calculate Score</Text>
      </TouchableOpacity>

      {/* Score Output */}
      {score !== null && (
        <View style={styles.outputBox}>
          <Text style={styles.score}>Score: {score}</Text>
          <Text style={styles.level}>Risk Level: {level}</Text>

          <Text style={styles.subTitle}>Preventions:</Text>

          {preventions.map((p, i) => (
            <Text key={i} style={styles.item}>• {p}</Text>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  inputGroup: { marginBottom: 15 },
  label: { marginTop: 10, fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  btn: {
    marginTop: 20,
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 10,
  },
  btnText: { textAlign: "center", color: "#fff", fontSize: 18 },
  outputBox: {
    marginTop: 25,
    padding: 15,
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
  },
  score: { fontSize: 22, fontWeight: "bold" },
  level: { fontSize: 18, marginTop: 5 },
  subTitle: { marginTop: 15, fontWeight: "600", fontSize: 18 },
  item: { marginTop: 5, fontSize: 16 },
});
