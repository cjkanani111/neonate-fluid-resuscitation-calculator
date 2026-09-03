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
    borderLeftWidth: 5,
    borderRadius: 10,
    padding: 10, // Reduced from 14 for a tighter fit
    marginVertical: 4, // Reduced from 8 to bring cards closer
    elevation: 1,
  },

  title: {
    fontSize: 15, // Reduced from 18
    fontWeight: "700",
    marginBottom: 6, // Reduced from 10
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 1, // Tighter line spacing
  },

  label: {
    fontSize: 13, // Reduced from 15
    color: "#555",
  },

  value: {
    fontSize: 15, // Reduced from 18
    fontWeight: "700",
    color: "#111",
  },
});