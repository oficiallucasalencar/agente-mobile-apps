import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { MAPA_ARENA_V1, criarEstadoCameraFPS } from "../engine/arena3d";
import { CHAMADAS_RADIO_BATALHAO, dispararEventoTatico } from "../audio/somTatico";
import { EngineLocal } from "../game/engineLocal.ts";
import { NetworkClient } from "../game/networkClient.ts";

export default function PartidaScreen({ arma }) {
  const [engine] = useState(() => new EngineLocal());
  const [netClient] = useState(() => new NetworkClient());
  const [logs, setLogs] = useState(["Partida iniciada no modo X1 Tático."]);
  const [stats, setStats] = useState({ hp: 100, armor: 100, ammo: 30, reserve: 90, botAlive: true });
  const [statusRede, setStatusRede] = useState("Modo Offline / Bots Ativo");

  const addLog = (msg) => {
    setLogs((prev) => [msg, ...prev.slice(0, 15)]);
  };

  useEffect(() => {
    // Simula presença online e heartbeat
    const interval = setInterval(() => {
      try {
        engine.updateAI((dmg) => {
          addLog(`Alerta: Oponente infligiu ${dmg} de dano!`);
          setStats({
            hp: engine.playerHp,
            armor: engine.playerArmor,
            ammo: engine.ammo,
            reserve: engine.reserveAmmo,
            botAlive: engine.bots.some((b) => b.alive),
          });
        });
      } catch (err) {
        addLog("Erro no loop de IA: " + err.message);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [engine]);

  const handleTiro = () => {
    try {
      const resultado = engine.shoot();
      const audioEvt = dispararEventoTatico("tiro", { classe: "Rifle", distancia: 15 });
      
      if (resultado.hit) {
        addLog(`Disparo certeiro! Dano aplicado ao bot ${resultado.botId}.`);
      } else if (engine.ammo <= 0) {
        addLog("Carregador vazio! Recarregue a arma.");
      } else {
        addLog(`Disparo efetuado (${audioEvt.perfil.ganho} gain). Errou o alvo.`);
      }

      setStats({
        hp: engine.playerHp,
        armor: engine.playerArmor,
        ammo: engine.ammo,
        reserve: engine.reserveAmmo,
        botAlive: engine.bots.some((b) => b.alive),
      });
    } catch (err) {
      addLog("Erro ao disparar: " + err.message);
    }
  };

  const handleRecarga = () => {
    try {
      engine.reload();
      const radioEvt = dispararEventoTatico("radio_batalhao", { id: "recarga" });
      addLog(`Rádio [${radioEvt.chamada.indicativo}]: ${radioEvt.chamada.mensagem}`);
      setStats({
        hp: engine.playerHp,
        armor: engine.playerArmor,
        ammo: engine.ammo,
        reserve: engine.reserveAmmo,
        botAlive: engine.bots.some((b) => b.alive),
      });
    } catch (err) {
      addLog("Erro ao recarregar: " + err.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.mapText}>{MAPA_ARENA_V1.nome} | HP: {stats.hp} | Colete: {stats.armor}</Text>
        <Text style={styles.ammoText}>Munição: {stats.ammo} / {stats.reserve}</Text>
      </View>

      <View style={styles.arenaView}>
        <Text style={styles.arenaTitle}>🎯 CÂMERA FPS TÁTICA</Text>
        <Text style={styles.weaponActive}>Arma: {arma?.nome || "M4-X1"}</Text>
        <Text style={styles.netStatus}>{statusRede} (Placard: {engine.score.kills} K / {engine.score.deaths} D)</Text>
        
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.shootBtn} onPress={handleTiro}>
            <Text style={styles.btnText}>DISPARAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reloadBtn} onPress={handleRecarga}>
            <Text style={styles.btnText}>RECARREGAR</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.logContainer}>
        <Text style={styles.logTitle}>Log Tático e Tratamento de Erro:</Text>
        <ScrollView style={styles.logScroll}>
          {logs.map((l, index) => (
            <Text key={index} style={styles.logLine}>• {l}</Text>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617", padding: 12 },
  header: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#1e293b", padding: 10, borderRadius: 8, marginBottom: 10 },
  mapText: { color: "#38bdf8", fontWeight: "bold", fontSize: 13 },
  ammoText: { color: "#facc15", fontWeight: "bold", fontSize: 13 },
  arenaView: { backgroundColor: "#0f172a", borderRadius: 12, padding: 16, alignItems: "center", borderWidth: 1, borderColor: "#334155", marginBottom: 10 },
  arenaTitle: { color: "#f8fafc", fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  weaponActive: { color: "#94a3b8", fontSize: 14, marginBottom: 4 },
  netStatus: { color: "#4ade80", fontSize: 12, marginBottom: 16 },
  actionRow: { flexDirection: "row", gap: 12, width: "100%" },
  shootBtn: { flex: 1, backgroundColor: "#dc2626", padding: 16, borderRadius: 8, alignItems: "center" },
  reloadBtn: { flex: 1, backgroundColor: "#2563eb", padding: 16, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#ffffff", fontWeight: "bold", fontSize: 15 },
  logContainer: { flex: 1, backgroundColor: "#1e293b", borderRadius: 8, padding: 10 },
  logTitle: { color: "#f1f5f9", fontWeight: "bold", marginBottom: 6, fontSize: 13 },
  logScroll: { flex: 1 },
  logLine: { color: "#94a3b8", fontSize: 11, marginBottom: 3 },
});
