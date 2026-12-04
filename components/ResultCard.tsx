import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Row = {
  label?: string;
  value: string;
};

type Props = {
  title: string;
  accentColor: string;
  backgroundColor: string;
  rows: Row[];
};

export default function ResultCard({
  title,
  accentColor,
  backgroundColor,
  rows,
}: Props) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor, borderLeftColor: accentColor },
      ]}
    >
      <Text style={[styles.title, { color: accentColor }]}>
        {title}
      </Text>

      {rows.map((row, index) => (
        <View key={index} style={styles.row}>
          {row.label ? (
            <Text style={styles.label}>{row.label}</Text>
          ) : null}

          <Text style={styles.value}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderLeftWidth: 5,
    borderRadius: 8,
    padding: 8, // Tighter internal padding
    marginVertical: 4,
    elevation: 1,
  },
  title: {
    fontSize: 14, // Scaled down to fit side-by-side
    fontWeight: "700",
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 1,
  },
  label: {
    fontSize: 12,
    color: "#555",
    flexShrink: 1, // Prevents long labels from pushing values off-screen
  },
  value: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
    textAlign: "right",
  },
});