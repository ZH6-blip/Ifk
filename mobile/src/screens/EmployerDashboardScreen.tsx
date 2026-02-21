import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ActionCard } from "../components/ActionCard";

export const EmployerDashboardScreen = () => (
  <View style={styles.container}>
    <Text style={styles.header}>Employer Tools</Text>
    <View style={styles.grid}>
      <ActionCard icon="➕" label="Post Job" />
      <ActionCard icon="🤝" label="Create Contract" />
      <ActionCard icon="✅" label="Mark Attendance" />
      <ActionCard icon="🏦" label="Pay Wages" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  grid: { flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap" },
});
