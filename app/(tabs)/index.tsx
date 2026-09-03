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
import { SafeAreaView } from "react-native-safe-area-context";

import FeedPercentagePicker from "../../components/FeedPercentagePicker";
import ResultCard from "../../components/ResultCard";
import { calculateFluids } from "../../utils/calculations";

export default function HomeScreen() {
  const [weight, setWeight] = useState("");
  const [day, setDay] = useState("1");
  const [extra, setExtra] = useState(false);
  const [dripType, setDripType] = useState("micro");
  const [feedPercent, setFeedPercent] = useState(100);

  const handleWeightChange = (val: string) => {
    if (/^\d*\.?\d{0,3}$/.test(val)) setWeight(val);
  };

  const handleDayChange = (val: string) => {
    if (val === "") {
      setDay("");
      return;
    }
    const numericStr = val.replace(/[^0-9]/g, '');
    if (numericStr === "") {
      setDay("");
      return;
    }
    const d = parseInt(numericStr, 10);
    if (d > 12) {
      setDay(">12");
    } else {
      setDay(d.toString());
    }
  };

  const isValidWeightAndDay = () => {
    const w = parseFloat(weight);
    const d = day === ">12" ? 13 : parseInt(day, 10);
    return !isNaN(w) && w >= 0.5 && w <= 5 && !isNaN(d) && d >= 1;
  };

  const calcDay = day === ">12" ? 13 : day;
  // Simplified call without manual overrides
  const result = calculateFluids(weight, calcDay, extra, dripType, feedPercent);

  const resetCalculator = () => {
    setWeight("");
    setDay("1");
    setExtra(false);
    setDripType("micro");
    setFeedPercent(100);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.headerRow}>
            <Text style={styles.title}>NeoFluidSR</Text>
            <TouchableOpacity style={styles.resetHeaderButton} onPress={resetCalculator}>
              <Text style={styles.resetHeaderButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Row 1: Weight and Day */}
          <View style={styles.inputRow}>
            <View style={styles.halfInput}>
              <Text style={styles.sectionLabel}>Weight (kg)</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={weight}
                onChangeText={handleWeightChange}
                placeholder="0.5 - 5.0"
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.sectionLabel}>Day of Life</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={day}
                onChangeText={handleDayChange}
                placeholder="1 - 12"
              />
            </View>
          </View>

          {/* Row 2: Settings (Heat Loss & Drip Type) */}
          <View style={styles.inputRow}>
            <View style={styles.halfInput}>
              <Text style={styles.sectionLabel}>10% Heat Loss?</Text>
              <View style={styles.toggleGroup}>
                <TouchableOpacity style={[styles.smallToggle, !extra && styles.activeButton]} onPress={() => setExtra(false)}>
                  <Text style={[styles.toggleText, !extra && styles.activeButtonText]}>No</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.smallToggle, extra && styles.activeButton]} onPress={() => setExtra(true)}>
                  <Text style={[styles.toggleText, extra && styles.activeButtonText]}>Yes</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.sectionLabel}>Drip Type</Text>
              <View style={styles.toggleGroup}>
                <TouchableOpacity style={[styles.smallToggle, dripType === "micro" && styles.activeButton]} onPress={() => setDripType("micro")}>
                  <Text style={[styles.toggleText, dripType === "micro" && styles.activeButtonText]}>Micro</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.smallToggle, dripType === "macro" && styles.activeButton]} onPress={() => setDripType("macro")}>
                  <Text style={[styles.toggleText, dripType === "macro" && styles.activeButtonText]}>Macro</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <Text style={[styles.sectionLabel, { marginTop: 10 }]}>Enteral Feed %</Text>
          <FeedPercentagePicker value={feedPercent} onChange={setFeedPercent} />

          {/* Core Results Section */}
          <View style={styles.resultsContainer}>
            {!weight || !day ? (
              <Text style={styles.placeholderText}>Enter weight and day to calculate</Text>
            ) : !isValidWeightAndDay() ? (
              <Text style={styles.errorText}>Invalid input ranges (Weight: 0.5-5kg)</Text>
            ) : result ? (
              <>
                <View style={styles.resultsRow}>
                  <View style={styles.halfCard}>
                    <ResultCard
                      title="Enteral"
                      accentColor="#7c3aed"
                      backgroundColor="#f3e8ff"
                      rows={[
                        { label: "Vol/2 hrly feed", value: `${result.selectedFeed2Hourly.toFixed(1)} mL` },
                      ]}
                    />
                  </View>
                  <View style={styles.halfCard}>
                    <ResultCard
                      title="IV Fluids"
                      accentColor="#db2777"
                      backgroundColor="#fce7f3"
                      rows={[
                        { label: "Rate", value: `${result.ivHourly.toFixed(1)} mL/hr` },
                        { label: "Drip", value: `${result.dropsPerMinute} drops/min` },
                      ]}
                    />
                  </View>
                </View>

                <ResultCard
                  title="Daily Fluid Goal"
                  accentColor="#2563eb"
                  backgroundColor="#eff6ff"
                  rows={[
                    { label: "Volume per kg", value: `${result.perKg.toFixed(1)} mL/kg` },
                    { label: "Total Daily", value: `${result.totalDaily.toFixed(1)} mL` },
                  ]}
                />
              </>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: "#ffffff",
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563eb",
  },
  resetHeaderButton: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
  },
  resetHeaderButtonText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 13,
  },
  inputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  halfInput: {
    width: "48%",
  },
  input: {
    borderWidth: 1,
    padding: 7,
    marginVertical: 2,
    borderRadius: 8,
    borderColor: "#d1d5db",
    fontSize: 15,
  },
  toggleGroup: {
    flexDirection: "row",
    marginTop: 2,
  },
  smallToggle: {
    flex: 1, 
    paddingVertical: 7,
    borderRadius: 6,
    marginHorizontal: 2,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#2563eb",
  },
  toggleText: {
    fontWeight: "600",
    color: "black",
    fontSize: 12,
  },
  activeButtonText: {
    color: "white",
  },
  sectionLabel: {
    marginBottom: 2,
    fontWeight: "600",
    fontSize: 12,
    color: "#374151",
  },
  resultsContainer: {
    marginTop: 4,
  },
  resultsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  halfCard: {
    width: "48%",
  },
  placeholderText: {
    textAlign: "center",
    color: "#6b7280",
    marginVertical: 25,
    fontSize: 13,
  },
  errorText: {
    color: "red",
    textAlign: "center",
    fontWeight: "bold",
    marginVertical: 25,
    fontSize: 13,
  },
});