import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [weight, setWeight] = useState("");
  const [day, setDay] = useState(1);
  const [extra, setExtra] = useState(false);

  const isValidWeight = () => {
    const w = parseFloat(weight);
    return !isNaN(w) && w >= 0.5 && w <= 5;
  };

  const calculate = () => {
    const w = parseFloat(weight);
    const d = day;

    if (isNaN(w) || !d || !isValidWeight()) return null;

    let perKg;

    if (w < 1.5) {
      if (d === 1) perKg = 80;
      else if (d === 2) perKg = 100;
      else if (d === 3) perKg = 110;
      else if (d === 4) perKg = 120;
      else perKg = Math.min(120 + (d - 4) * 10, 180);
    } else {
      if (d === 1) perKg = 60;
      else if (d === 2) perKg = 80;
      else if (d === 3) perKg = 100;
      else if (d === 4) perKg = 110;
      else if (d === 5) perKg = 120;
      else perKg = Math.min(120 + (d - 5) * 10, 180);
    }

    const baseTotal = w * perKg;
    let ivHourly = baseTotal / 24;

    if (extra) ivHourly *= 1.1;

    const feed2Hourly = baseTotal / 12;

    return {
      perKg,
      total: baseTotal,
      ivHourly,
      feed2Hourly,
    };
  };

  const result = calculate();

  const resetCalculator = () => {
    setWeight("");
    setDay(1);
    setExtra(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          Neonate Fluid Resuscitation Calculator
        </Text>

        <Text>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />

        <Text>Day of Life</Text>

        {[
          [1, 2, 3, 4, 5, 6],
          [7, 8, 9, 10, 11, 12],
        ].map((row, rowIndex) => (
          <View key={rowIndex} style={styles.dayRow}>
            {row.map((d) => (
              <TouchableOpacity
                key={d}
                style={[
                  styles.dayButton,
                  day === d && styles.activeButton,
                ]}
                onPress={() => setDay(d)}
              >
                <Text
                  style={[
                    styles.dayButtonText,
                    day === d && styles.activeButtonText,
                  ]}
                >
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <Text style={{ marginTop: 12 }}>
          Add 10% extra fluids for heat loss
        </Text>

        <View style={styles.extraRow}>
          <TouchableOpacity
            style={[
              styles.choiceButton,
              !extra && styles.activeButton,
            ]}
            onPress={() => setExtra(false)}
          >
            <Text
              style={[
                styles.choiceButtonText,
                !extra && styles.activeButtonText,
              ]}
            >
              No
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.choiceButton,
              extra && styles.activeButton,
            ]}
            onPress={() => setExtra(true)}
          >
            <Text
              style={[
                styles.choiceButtonText,
                extra && styles.activeButtonText,
              ]}
            >
              Yes
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.result}>
          {!weight ? (
            <Text>-</Text>
          ) : !isValidWeight() ? (
            <Text style={{ color: "red" }}>
              Invalid weight (0.5–5 kg)
            </Text>
          ) : result ? (
            <>
              <Text>{result.perKg.toFixed(1)} mL/kg/day</Text>
              <Text>{result.total.toFixed(1)} mL/day</Text>

              <Text style={styles.outputLabel}>IV Rate (Hourly)</Text>
              <Text style={styles.hourly}>
                {result.ivHourly.toFixed(1)} mL/hr
              </Text>

              <Text style={styles.outputLabel}>
                Feed Volume (2-Hourly)
              </Text>
              <Text style={styles.feedVolume}>
                {result.feed2Hourly.toFixed(1)} mL/feed
              </Text>
            </>
          ) : (
            <Text>-</Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetCalculator}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#ffffff",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 10,
  },
  dayRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 6,
  },
  dayButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    margin: 4,
    minWidth: 45,
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },
  dayButtonText: {
    color: "black",
    fontWeight: "600",
  },
  activeButton: {
    backgroundColor: "#2563eb",
  },
  activeButtonText: {
    color: "white",
  },
  extraRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
  },
  choiceButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginHorizontal: 8,
    backgroundColor: "#e5e7eb",
  },
  choiceButtonText: {
    fontWeight: "600",
    color: "black",
  },
  result: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#fce7f3",
    borderRadius: 10,
  },
  outputLabel: {
    marginTop: 12,
    fontWeight: "600",
  },
  hourly: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#db2777",
  },
  feedVolume: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7c3aed",
  },
  resetButton: {
    marginTop: 15,
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  resetButtonText: {
    color: "white",
    fontWeight: "600",
  },
});