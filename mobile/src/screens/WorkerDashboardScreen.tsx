import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ActionCard } from "../components/ActionCard";

export const WorkerDashboardScreen = () => (
  <View style={styles.container}>
    <Text style={styles.header}>Worker Tools</Text>
    <View style={styles.grid}>
      <ActionCard icon="📍" label="Nearby Jobs" />
      <ActionCard icon="📝" label="Contracts" />
      <ActionCard icon="📆" label="Attendance" />
      <ActionCard icon="💸" label="Payments" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  grid: { flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap" },
});
