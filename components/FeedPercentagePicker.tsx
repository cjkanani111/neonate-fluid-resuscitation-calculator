import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  value: number;
  onChange: (val: number) => void;
};

export default function FeedPercentagePicker({ value, onChange }: Props) {
  // 5 core options for perfect single-row distribution
  const percentages = [0, 25, 50, 75, 100];

  return (
    <View style={styles.container}>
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
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
    marginBottom: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 3,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#2563eb",
  },
  buttonText: {
    fontWeight: "600",
    color: "black",
    fontSize: 13,
  },
  activeText: {
    color: "white",
  },
});