import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { ARSENAL_POR_CLASSE, SLOTS_EQUIPAMENTO } from "../data/arsenal";
import { FACTIONS } from "../game/loadout";

export default function ArsenalScreen({ armaAtivaId = "m4_x1", onSelecionarArma, onEntrarPartida }) {
  const [facao, setFacao] = useState("counter");
  const [erroMsg, setErroMsg] = useState(null);

  const handleSelecionar = (id) => {
    try {
      onSelecionarArma(id);
      setErroMsg(null);
    } catch (err) {
      setErroMsg("Erro ao equipar arma: " + err.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>STRIKE X1 - CUSTOMIZAÇÃO DE LOADOUT</Text>
      
      {erroMsg && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{erroMsg}</Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Escolha a Facção</Text>
        <View style={styles.row}>
          {Object.values(FACTIONS).map((f) => (
            <TouchableOpacity
              key={f.id}
              style={[styles.faucetBtn, facao === f.id && { backgroundColor: f.color }]}
              onPress={() => setFacao(f.id)}
            >
              <Text style={styles.faucetText}>{f.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Equipamentos Táticos Ativos</Text>
        {Object.values(SLOTS_EQUIPAMENTO).map((slot) => (
          <View key={slot.id} style={styles.gearItem}>
            <Text style={styles.gearText}>✓ {slot.nome} (Nível Máximo)</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Arsenal por Categoria</Text>
        {Object.entries(ARSENAL_POR_CLASSE).map(([classe, armas]) => (
          <View key={classe} style={styles.classGroup}>
            <Text style={styles.classTitle}>{classe}</Text>
            {armas.map((arma) => {
              const ativa = arma.id === armaAtivaId;
              return (
                <TouchableOpacity
                  key={arma.id}
                  style={[styles.weaponCard, ativa && styles.weaponCardActive]}
                  onPress={() => handleSelecionar(arma.id)}
                >
                  <View>
                    <Text style={[styles.weaponName, ativa && { color: '#fff' }]}>{arma.nome}</Text>
                    <Text style={styles.weaponStats}>Dano: {arma.dano} | Cadência: {arma.cadencia} RPM | Alcance: {arma.alcance}m</Text>
                  </View>
                  <Text style={[styles.selectBadge, ativa && styles.selectBadgeActive]}>
                    {ativa ? "EQUIPADA" : "SELECIONAR"}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.startButton} onPress={onEntrarPartida}>
        <Text style={styles.startText}>ENTRAR NA ARENA X1</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", color: "#f8fafc", marginBottom: 12, textAlign: "center" },
  errorBanner: { backgroundColor: "#7f1d1d", padding: 10, borderRadius: 6, marginBottom: 12 },
  errorText: { color: "#fca5a5", textAlign: "center", fontWeight: "bold" },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: "#38bdf8", marginBottom: 8 },
  row: { flexDirection: "row", gap: 10 },
  faucetBtn: { flex: 1, padding: 12, backgroundColor: "#334155", borderRadius: 8, alignItems: "center" },
  faucetText: { color: "#fff", fontWeight: "bold" },
  gearItem: { backgroundColor: "#1e293b", padding: 8, borderRadius: 6, marginBottom: 4 },
  gearText: { color: "#cbd5e1" },
  classGroup: { marginBottom: 12 },
  classTitle: { fontSize: 14, fontWeight: "bold", color: "#94a3b8", marginBottom: 4 },
  weaponCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 8,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#334155",
  },
  weaponCardActive: {
    borderColor: "#3b82f6",
    backgroundColor: "#1d4ed8",
  },
  weaponName: { fontSize: 16, fontWeight: "bold", color: "#e2e8f0" },
  weaponStats: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  selectBadge: { fontSize: 12, color: "#64748b", fontWeight: "bold" },
  selectBadgeActive: { color: "#ffffff" },
  startButton: { backgroundColor: "#16a34a", padding: 16, borderRadius: 10, alignItems: "center", marginBottom: 30 },
  startText: { color: "#ffffff", fontSize: 16, fontWeight: "bold" },
});
