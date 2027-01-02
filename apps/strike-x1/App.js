import React, { useMemo, useState } from "react";
import { SafeAreaView, View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { ARSENAL_POR_CLASSE } from "./src/data/arsenal";
import ArsenalScreen from "./src/screens/ArsenalScreen";
import PartidaScreen from "./src/screens/PartidaScreen";

export default function App() {
  const [tela, setTela] = useState("arsenal");
  const [armaAtivaId, setArmaAtivaId] = useState("m4_x1");

  const armaAtiva = useMemo(() => {
    const todas = Object.values(ARSENAL_POR_CLASSE).flat();
    return todas.find((a) => a.id === armaAtivaId) || todas[0];
  }, [armaAtivaId]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navBar}>
        <TouchableOpacity
          style={[styles.navButton, tela === "arsenal" && styles.activeTab]}
          onPress={() => setTela("arsenal")}
        >
          <Text style={[styles.navText, tela === "arsenal" && styles.activeText]}>Arsenal / Loadout</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, tela === "partida" && styles.activeTab]}
          onPress={() => setTela("partida")}
        >
          <Text style={[styles.navText, tela === "partida" && styles.activeText]}>Partida X1 / Batalha</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {tela === "arsenal" ? (
          <ArsenalScreen
            armaAtivaId={armaAtivaId}
            onSelecionarArma={setArmaAtivaId}
            onEntrarPartida={() => setTela("partida")}
          />
        ) : (
          <PartidaScreen arma={armaAtiva} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  navBar: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    padding: 10,
    justifyContent: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#334155",
  },
  activeTab: {
    backgroundColor: "#2563eb",
  },
  navText: {
    color: "#94a3b8",
    fontWeight: "bold",
  },
  activeText: {
    color: "#ffffff",
  },
  content: {
    flex: 1,
  },
});
