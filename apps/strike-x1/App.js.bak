import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FACTIONS, EQUIPMENTS } from './src/game/loadout';
import { EngineLocal } from './src/game/engineLocal';
import { NetworkClient } from './src/game/networkClient';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [faction, setFaction] = useState('counter');
  const [selectedWeapon, setSelectedWeapon] = useState('m4a1');
  const [gameMode, setGameMode] = useState('bots');
  const [hudLogs, setHudLogs] = useState(['Partida iniciada. Boa sorte!']);

  const engineRef = useRef(new EngineLocal());
  const netRef = useRef(new NetworkClient());

  useEffect(() => {
    netRef.current.init((msg) => {
      setHudLogs(prev => [msg, ...prev].slice(0, 10));
    });
  }, []);

  const startGame = (mode) => {
    setGameMode(mode);
    setScreen('game');
    engineRef.current.start((log) => {
      setHudLogs(prev => [log, ...prev].slice(0, 10));
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {screen === 'menu' && (
        <View style={styles.menuContainer}>
          <Text style={styles.title}>STRIKE X1</Text>
          <Text style={styles.subtitle}>Tactical FPS Mobile</Text>
          
          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('loadout')}>
            <Text style={styles.btnText}>CONFIGURAR LOADOUT</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnPrimary} onPress={() => startGame('bots')}>
            <Text style={styles.btnText}>JOGAR VS BOTS (OFFLINE)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSecondary} onPress={() => startGame('online')}>
            <Text style={styles.btnText}>MODO ONLINE X1</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'loadout' && (
        <ScrollView style={styles.loadoutContainer}>
          <Text style={styles.headerTitle}>ESCOLHA SUA FACÇÃO</Text>
          <View style={styles.row}>
            <TouchableOpacity 
              style={[styles.factionCard, faction === 'counter' && styles.selectedCard]}
              onPress={() => setFaction('counter')}
            >
              <Text style={styles.cardTitle}>Contra-Terroristas</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.factionCard, faction === 'terror' && styles.selectedCard]}
              onPress={() => setFaction('terror')}
            >
              <Text style={styles.cardTitle}>Terroristas</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.headerTitle}>ARMAMENTO PRINCIPAL</Text>
          <View style={styles.row}>
            {Object.keys(EQUIPMENTS).map((key) => (
              <TouchableOpacity 
                key={key}
                style={[styles.weaponCard, selectedWeapon === key && styles.selectedCard]}
                onPress={() => setSelectedWeapon(key)}
              >
                <Text style={styles.cardTitle}>{EQUIPMENTS[key].name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('menu')}>
            <Text style={styles.btnText}>SALVAR E VOLTAR</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'game' && (
        <View style={styles.gameContainer}>
          <View style={styles.hudTop}>
            <Text style={styles.hudText}>Modo: {gameMode.toUpperCase()}</Text>
            <TouchableOpacity onPress={() => { engineRef.current.stop(); setScreen('menu'); }}>
              <Text style={styles.exitText}>SAIR</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.arena}>
            <Text style={styles.arenaInf}>ÁREA DE COMBATE TÁTICO</Text>
          </View>

          <View style={styles.hudLogsContainer}>
            {hudLogs.map((log, index) => (
              <Text key={index} style={styles.logText}>{log}</Text>
            ))}
          </View>

          <View style={styles.controlsBar}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => engineRef.current.shoot()}>
              <Text style={styles.btnText}>ATIRAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => engineRef.current.reload()}>
              <Text style={styles.btnText}>RECARREGAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#00ffcc',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 40,
    textAlign: 'center',
  },
  btnPrimary: {
    backgroundColor: '#00ffcc',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  btnSecondary: {
    backgroundColor: '#ff3366',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  btnText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadoutContainer: {
    flex: 1,
    padding: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 15,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  factionCard: {
    width: '48%',
    backgroundColor: '#1e1e1e',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  weaponCard: {
    width: '48%',
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#00ffcc',
  },
  cardTitle: {
    color: '#fff',
    fontWeight: 'bold',
  },
  gameContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  hudTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#1e1e1e',
  },
  hudText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  exitText: {
    color: '#ff3366',
    fontWeight: 'bold',
  },
  arena: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    margin: 10,
    borderRadius: 8,
  },
  arenaInf: {
    color: '#444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  hudLogsContainer: {
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.8)',
    maxHeight: 120,
  },
  logText: {
    color: '#00ffcc',
    fontSize: 12,
    marginBottom: 2,
  },
  controlsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#1e1e1e',
  },
  actionBtn: {
    backgroundColor: '#333',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  }
});
