import React from "react";
import { StyleSheet, Text, View } from "react-native";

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
    borderLeftWidth: 6,
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    elevation: 2,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 2,
  },

  label: {
    fontSize: 15,
    color: "#555",
  },

  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
});