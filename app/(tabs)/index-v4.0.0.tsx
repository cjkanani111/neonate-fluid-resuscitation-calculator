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
  const [dripType, setDripType] = useState("macro");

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

    const dripFactor = dripType === "macro" ? 20 : 60;

    const dropsPerMinute = Math.ceil(
      (ivHourly * dripFactor) / 60
    );

    return {
      perKg,
      total: baseTotal,
      ivHourly,
      feed2Hourly,
      dropsPerMinute,
    };
  };

  const result = calculate();

  const resetCalculator = () => {
    setWeight("");
    setDay(1);
    setExtra(false);
    setDripType("macro");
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

        <Text style={styles.sectionLabel}>
          Add 10% extra fluids for heat loss
        </Text>

        <View style={styles.compactRow}>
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

        <Text style={styles.sectionLabel}>
          Drip Type
        </Text>

        <View style={styles.compactRow}>
          <TouchableOpacity
            style={[
              styles.choiceButton,
              dripType === "macro" && styles.activeButton,
            ]}
            onPress={() => setDripType("macro")}
          >
            <Text
              style={[
                styles.choiceButtonText,
                dripType === "macro" && styles.activeButtonText,
              ]}
            >
              Macrodrip
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.choiceButton,
              dripType === "micro" && styles.activeButton,
            ]}
            onPress={() => setDripType("micro")}
          >
            <Text
              style={[
                styles.choiceButtonText,
                dripType === "micro" && styles.activeButtonText,
              ]}
            >
              Microdrip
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

              <Text>
                {result.total.toFixed(1)} mL/day
              </Text>

              <View style={styles.outputRow}>
                <View style={styles.outputBox}>
                  <Text style={styles.outputLabel}>
                    IV Rate (Hourly)
                  </Text>

                  <Text style={styles.hourly}>
                    {result.ivHourly.toFixed(1)} mL/hr
                  </Text>
                </View>

                <View style={styles.outputBox}>
                  <Text style={styles.outputLabel}>
                    No. of drops/min
                  </Text>

                  <Text style={styles.hourly}>
                    {result.dropsPerMinute}
                  </Text>
                </View>
              </View>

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
          <Text style={styles.resetButtonText}>
            Reset
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#ffffff",
    flexGrow: 1,
  },

  title: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 16,
  },

  input: {
    borderWidth: 1,
    padding: 9,
    marginVertical: 8,
    borderRadius: 10,
  },

  dayRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 4,
  },

  dayButton: {
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 8,
    margin: 3,
    minWidth: 40,
    alignItems: "center",
    backgroundColor: "#e5e7eb",
  },

  dayButtonText: {
    color: "black",
    fontWeight: "600",
    fontSize: 14,
  },

  activeButton: {
    backgroundColor: "#2563eb",
  },

  activeButtonText: {
    color: "white",
  },

  sectionLabel: {
    marginTop: 8,
    marginBottom: 2,
  },

  compactRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 4,
  },

  choiceButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 6,
    backgroundColor: "#e5e7eb",
  },

  choiceButtonText: {
    fontWeight: "600",
    color: "black",
    fontSize: 13,
  },

  result: {
    marginTop: 16,
    padding: 14,
    backgroundColor: "#fce7f3",
    borderRadius: 10,
  },

  outputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  outputBox: {
    flex: 1,
  },

  outputLabel: {
    fontWeight: "600",
    fontSize: 13
  },

  hourly: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#db2777",
    margin: 3
  },

  feedVolume: {
    marginTop: 8,
    fontSize: 17,
    fontWeight: "bold",
    color: "#7c3aed",
    marginTop: 2
  },

  resetButton: {
    marginTop: 14,
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  resetButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});