import { COLORS } from "../theme/colors";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
  value: string;
  highlight?: boolean;
};

export default function ResultRow({
  label,
  value,
  highlight = false,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text
        style={[
          styles.value,
          highlight && styles.highlight,
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.subtext,
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginTop: 2,
  },

  highlight: {
    color: COLORS.primary,
    fontSize: 20,
  },
});