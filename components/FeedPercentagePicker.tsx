import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  value: number;
  onChange: (val: number) => void;
};

export default function FeedPercentagePicker({ value, onChange }: Props) {
  // Split into 2 rows so all 11 options stay tap-friendly on small screens
  const topRow = [0, 10, 20, 30, 40, 50];
  const bottomRow = [60, 70, 80, 90, 100];

  const renderRow = (percentages: number[]) => (
    <View style={styles.row}>
      {percentages.map((percent) => (
        <TouchableOpacity
          key={percent}
          style={[styles.button, value === percent && styles.activeButton]}
          onPress={() => onChange(percent)}
        >
          <Text style={[styles.buttonText, value === percent && styles.activeText]}>
            {percent}%
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {renderRow(topRow)}
      {renderRow(bottomRow)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 4,
    marginBottom: 8,
    gap: 6,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 2,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#2563eb",
  },
  buttonText: {
    fontWeight: "600",
    color: "black",
    fontSize: 12,
  },
  activeText: {
    color: "white",
  },
});