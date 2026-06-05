import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { saveNexusEvent } from "./src/lib/supabaseRest";

const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);

  const press = async (key) => {
    if (key === "C") return setDisplay("0");
    if (key === "=") {
      try {
        const result = Function("return (" + display.replace(/[^0-9+\-*/().]/g, "") + ")")();
        const item = { expression: display, result: String(result) };
        setHistory([item, ...history].slice(0, 8));
        setDisplay(String(result));
        await saveNexusEvent("calculator_result", item);
      } catch {
        setDisplay("Erro");
      }
      return;
    }
    setDisplay(display === "0" || display === "Erro" ? key : display + key);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.orb}><Ionicons name="calculator" size={42} color="#06111F" /></View>
        <Text style={styles.title}>calculadora Expo historico e Supabase</Text>
        <Text style={styles.subtitle}>Calculadora Expo Go com historico e camada Supabase.</Text>
        <View style={styles.display}><Text style={styles.displayText}>{display}</Text></View>
        <View style={styles.grid}>{keys.map((key) => (
          <TouchableOpacity key={key} style={styles.key} onPress={() => press(key)}>
            <Text style={styles.keyText}>{key}</Text>
          </TouchableOpacity>
        ))}</View>
        {history.map((item) => <Text key={item.expression} style={styles.history}>{item.expression} = {item.result}</Text>)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#07111F" },
  container: { padding: 24, gap: 16, alignItems: "stretch" },
  orb: { alignSelf: "center", width: 104, height: 104, borderRadius: 52, alignItems: "center", justifyContent: "center", backgroundColor: "#8FD3FF", marginTop: 18 },
  title: { color: "#EDF6FF", fontSize: 32, lineHeight: 38, textAlign: "center", fontWeight: "900" },
  subtitle: { color: "#AFC7DD", fontSize: 17, lineHeight: 24, textAlign: "center" },
  display: { minHeight: 76, borderRadius: 8, borderWidth: 1, borderColor: "#284A69", backgroundColor: "#0D1E33", padding: 16, justifyContent: "center" },
  displayText: { color: "#EDF6FF", fontSize: 36, textAlign: "right", fontWeight: "800" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  key: { width: "23%", minHeight: 58, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor: "#173657" },
  keyText: { color: "#EDF6FF", fontSize: 22, fontWeight: "900" },
  history: { color: "#AFC7DD", fontSize: 15 },
  inputRow: { flexDirection: "row", gap: 10 },
  input: { flex: 1, minHeight: 52, borderRadius: 8, borderWidth: 1, borderColor: "#284A69", backgroundColor: "#0D1E33", color: "#EDF6FF", paddingHorizontal: 14, fontSize: 16 },
  addButton: { width: 52, borderRadius: 8, alignItems: "center", justifyContent: "center", backgroundColor: "#34D399" },
  addText: { color: "#06111F", fontSize: 28, fontWeight: "900" },
  card: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 8, borderWidth: 1, borderColor: "#254766", backgroundColor: "#0D1E33", padding: 14 },
  cardText: { color: "#DDEEFF", fontSize: 16, flex: 1 },
});
