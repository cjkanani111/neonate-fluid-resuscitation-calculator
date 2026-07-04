import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ResultRow from "./ResultRow";

type Props = {
  result: any;
};

export default function ResultCard({ result }: Props) {
  if (!result) {
    return (
      <View style={styles.result}>
        <Text>-</Text>
      </View>
    );
  }

  return (
    <View style={styles.result}>

    <ResultRow
      label="Total Fluid Requirement"
      value={`${result.totalDaily.toFixed(1)} mL/day`}
      highlight
    />

    <ResultRow
      label="IV Rate"
      value={`${result.ivHourly.toFixed(1)} mL/hr`}
    />

    <ResultRow
      label="Drops/min"
      value={`${result.dropsPerMinute}`}
    />

    <ResultRow
      label="Enteral (NG) Feed"
      value={`${result.selectedFeed2Hourly.toFixed(
        1
      )} mL every 2 hr`}
    />
  </View>
  );
}

const styles = StyleSheet.create({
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
    fontSize: 13,
  },

  hourly: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#db2777",
    margin: 3,
  },

  feedVolume: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#7c3aed",
    marginTop: 2,
  },
});