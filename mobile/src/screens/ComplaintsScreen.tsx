import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const ComplaintsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Grievance Redressal</Text>
    <Text style={styles.item}>• File complaint against employer/worker</Text>
    <Text style={styles.item}>• Attach photo or transaction proof</Text>
    <Text style={styles.item}>• Track status: Open → In Review → Resolved</Text>
    <Text style={styles.item}>• NGO helpline shortcut in local language</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  item: { fontSize: 15, marginBottom: 8 },
});
