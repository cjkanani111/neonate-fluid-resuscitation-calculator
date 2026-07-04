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

export default function FeedPercentagePicker({
  value,
  onChange,
}: Props) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => onChange(0)}
            >
                <Text style={styles.text}>0%</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => onChange(100)}
            >
                <Text style={styles.text}>100%</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginVertical: 12,
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#999",
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});