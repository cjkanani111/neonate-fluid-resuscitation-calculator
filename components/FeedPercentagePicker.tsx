import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Props = {
  value: number;
  onChange: (value: number) => void;
};

const percentages = [
  0, 10, 20, 30, 40,
  50, 60, 70, 80, 90, 100,
];

export default function FeedPercentagePicker({
  value,
  onChange,
}: Props) {
  return (
    <View style={styles.container}>
      {percentages.map((p) => (
        <TouchableOpacity
          key={p}
          style={[
            styles.button,
            value === p && styles.selectedButton,
          ]}
          onPress={() => onChange(p)}
        >
          <Text
            style={[
              styles.buttonText,
              value === p && styles.selectedText,
            ]}
          >
            {p}%
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 12,
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#ffffff",
  },

  selectedButton: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  selectedText: {
    color: "#ffffff",
  },
});