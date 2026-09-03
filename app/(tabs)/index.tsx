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
import { SafeAreaView } from "react-native-safe-area-context"; // <-- Fixed Import

import FeedPercentagePicker from "../../components/FeedPercentagePicker";
import ResultCard from "../../components/ResultCard";
import { calculateFluids } from "../../utils/calculations";

export default function HomeScreen() {
  const [weight, setWeight] = useState("");
  const [day, setDay] = useState(1);
  const [extra, setExtra] = useState(false);
  const [dripType, setDripType] = useState("macro");
  const [feedPercent, setFeedPercent] = useState(100);

  const isValidWeight = () => {
    const w = parseFloat(weight);
    return !isNaN(w) && w >= 0.5 && w <= 5;
  };

  const result = calculateFluids(weight, day, extra, dripType, feedPercent);

  const resetCalculator = () => {
    setWeight("");
    setDay(1);
    setExtra(false);
    setDripType("macro");
    setFeedPercent(100);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>NeoFluidSR</Text>

          <Text style={styles.appTitle}>
            Neonatal Fluid Resuscitation Calculator
          </Text>

          <Text style={styles.sectionLabel}>Weight (kg)</Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
          />

          <Text style={styles.sectionLabel}>Day of Life</Text>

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
              style={[styles.choiceButton, !extra && styles.activeButton]}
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
              style={[styles.choiceButton, extra && styles.activeButton]}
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

          <Text style={styles.sectionLabel}>Drip Type</Text>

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

          <Text style={styles.sectionLabel}>
            Enteral (NG) Feed Percentage
          </Text>

          <FeedPercentagePicker
            value={feedPercent}
            onChange={setFeedPercent}
          />

          <View style={{ marginTop: 16 }}>
            {!weight ? (
              <Text style={{ textAlign: "center", color: "#6b7280" }}>
                Enter weight to calculate
              </Text>
            ) : !isValidWeight() ? (
              <Text
                style={{
                  color: "red",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                Invalid weight (0.5–5 kg)
              </Text>
            ) : result ? (
              <>
                <ResultCard
                  title="Daily Fluid Goal"
                  accentColor="#2563eb"
                  backgroundColor="#eff6ff"
                  rows={[
                    {
                      label: "Volume per kg",
                      value: `${result.perKg.toFixed(1)} mL/kg`,
                    },
                    {
                      label: "Total Daily",
                      value: `${result.totalDaily.toFixed(1)} mL`,
                    },
                  ]}
                />

                <ResultCard
                  title="IV Maintenance"
                  accentColor="#db2777"
                  backgroundColor="#fce7f3"
                  rows={[
                    {
                      label: "Hourly Rate",
                      value: `${result.ivHourly.toFixed(1)} mL/hr`,
                    },
                    {
                      label: "Drip Rate",
                      value: `${result.dropsPerMinute} gtt/min`,
                    },
                  ]}
                />

                <ResultCard
                  title="Enteral Feeds"
                  accentColor="#7c3aed"
                  backgroundColor="#f3e8ff"
                  rows={[
                    {
                      label: "2-Hourly Volume",
                      value: `${result.selectedFeed2Hourly.toFixed(1)} mL/feed`,
                    },
                  ]}
                />
              </>
            ) : null}
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={resetCalculator}>
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#ffffff",
    flexGrow: 1,
    // Removed justifyContent: "center" to fix Android touch target bug
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 2,
  },
  
  appTitle: {
    fontSize: 17,
    color: "#6b7280",
    marginBottom: 22,
  },

  input: {
    borderWidth: 1,
    padding: 9,
    marginVertical: 8,
    borderRadius: 10,
    borderColor: "#d1d5db",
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
    fontWeight: "600",
    fontSize: 13,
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