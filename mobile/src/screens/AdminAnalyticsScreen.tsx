import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const AdminAnalyticsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Admin / NGO Analytics</Text>
    <Text style={styles.metric}>📌 Repeat offenders: 24</Text>
    <Text style={styles.metric}>⏱️ Average wage delay: 6.2 days</Text>
    <Text style={styles.metric}>🗺️ High-risk regions: Delhi NCR, Mumbai, Bengaluru</Text>
    <Text style={styles.metric}>⭐ Trust score outliers flagged</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  metric: { fontSize: 16, marginBottom: 10 },
});
