import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

type Props = {
  icon: string;
  label: string;
  onPress?: () => void;
};

export const ActionCard = ({ icon, label, onPress }: Props) => (
  <Pressable style={styles.card} onPress={onPress}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.label}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    width: "47%",
    backgroundColor: "#f4f7ff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  icon: { fontSize: 28, marginBottom: 6 },
  label: { fontSize: 16, fontWeight: "600" },
});
