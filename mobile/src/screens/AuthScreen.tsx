import React from "react";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Auth">;

export const AuthScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛡️ IFK Saathi</Text>
      <Text style={styles.subtitle}>Phone OTP login for workers, employers and NGOs</Text>
      <TextInput keyboardType="phone-pad" placeholder="Phone Number" style={styles.input} />
      <TextInput keyboardType="number-pad" placeholder="OTP" style={styles.input} />
      <Pressable style={styles.button} onPress={() => navigation.replace("Home")}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
      <Text style={styles.smsHint}>No internet? Use SMS format: IFK OTP 9876543210</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 8 },
  subtitle: { fontSize: 15, color: "#555", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12, marginBottom: 12 },
  button: { backgroundColor: "#1a73e8", padding: 14, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700" },
  smsHint: { marginTop: 16, color: "#666", fontSize: 13 },
});
