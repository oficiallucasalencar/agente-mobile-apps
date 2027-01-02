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
  const [screen, setScreen] = useState('menu'); // menu, loadout, lobby, game
  const [faction, setFaction] = useState('counter');
  const [selectedWeapon, setSelectedWeapon] = useState('m4a1');
  const [gameMode, setGameMode] = useState('bots'); // bots or online
  const [hudLogs, setHudLogs] = useState(['Partida iniciada. Boa sorte!']);

  const engineRef = useRef(new EngineLocal());
  const netRef = useRef(new NetworkClient());
  const [gameState, setGameState] = useState({ hp: 100, ammo: 30, kills: 0, deaths: 0 });

  useEffect(() => {
    let interval;
    if (screen === 'game') {
      interval = setInterval(() => {
        engineRef.current.updateAI((dmg) => {
          setHudLogs(prev => [`Tomou ${dmg} de dano!`, ...prev.slice(0, 4)]);
        });
        setGameState({
          hp: engineRef.current.playerHp,
          ammo: engineRef.current.ammo,
          kills: engineRef.current.score.kills,
          deaths: engineRef.current.score.deaths,
        });
        if (engineRef.current.isGameOver) {
          Alert.setItem?.('Fim de Jogo', 'Você foi derrotado!', [{ text: 'Reiniciar', onPress: () => engineRef.current.reset() }]);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen]);

  const handleShoot = () => {
    const res = engineRef.current.shoot();
    if (res.hit) {
      setHudLogs(prev => [`Acertou tiro no ${res.botId}!`, ...prev.slice(0, 4)]);
    } else {
      setHudLogs(prev => ['Sem munição / Recarregue!', ...prev.slice(0, 4)]);
    }
    setGameState(prev => ({ ...prev, ammo: engineRef.current.ammo, kills: engineRef.current.score.kills }));
  };

  const handleReload = () => {
    engineRef.current.reload();
    setGameState(prev => ({ ...prev, ammo: engineRef.current.ammo }));
    setHudLogs(prev => ['Arma recarregada.', ...prev.slice(0, 4)]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {screen === 'menu' && (
        <View style={styles.centerContainer}>
          <Text style={styles.title}>STRIKE X1</Text>
          <Text style={styles.subtitle}>FPS Tático Mobile-First</Text>
          
          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('loadout')}>
            <Text style={styles.btnText}>🎮 Selecionar Loadout / Facção</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.btnSecondary} onPress={() => { setGameMode('bots'); setScreen('game'); engineRef.current.reset(); }}>
            <Text style={styles.btnText}>🤖 Jogar vs Bots (Offline)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSecondary} onPress={() => setScreen('lobby')}>
            <Text style={styles.btnText}>🌐 Lobby Online & X1</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'loadout' && (
        <View style={styles.containerPadded}>
          <Text style={styles.headerTitle}>LOJA & LOADOUT</Text>
          <View style={styles.row}>
            <TouchableOpacity 
              style={[styles.tabBtn, faction === 'counter' && styles.tabActive]}
              onsetImage={() => setFaction('counter')}
              onPress={() => setFaction('counter')}
            >
              <Text style={styles.btnText}>Contra-Terroristas</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.tabBtn, faction === 'terrorist' && styles.tabActive]}
              onPress={() => setFaction('terrorist')}
            >
              <Text style={styles.btnText}>Terroristas</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.listContainer}>
            <Text style={styles.sectionTitle}>Armas Disponíveis ({FACTIONS[faction].name})</Text>
            {FACTIONS[faction].weapons.map(w => (
              <TouchableOpacity 
                key={w.id} 
                style={[styles.itemCard, selectedWeapon === w.id && styles.itemCardSelected]}
                onPress={() => setSelectedWeapon(w.id)}
              >
                <Text style={styles.itemTitle}>{w.name} - ${w.price}</Text>
                <Text style={styles.itemDesc}>Dano: {w.damage} | Cadência: {w.fireRate} RPM | Pente: {w.magazine}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('menu')}>
            <Text style={styles.btnText}>Salvar e Voltar</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'lobby' && (
        <View style={styles.containerPadded}>
          <Text style={styles.headerTitle}>LOBBY ONLINE (X1)</Text>
          <Text style={styles.subtitle}>Jogadores Online na Região</Text>

          <ScrollView style={styles.listContainer}>
            {netRef.current.players.map(p => (
              <View key={p.id} style={styles.playerRow}>
                <Text style={styles.itemTitle}>{p.name} ({p.faction === 'counter' ? 'CT' : 'TR'})</Text>
                <TouchableOpacity 
                  style={styles.btnSmall}
                  onPress={() => {
                    Alert.alert('Convite X1', `Convidar ${p.name} para X1?`, [
                      { text: 'Cancelar' },
                      { text: 'Convidar', onPress: () => { Alert.alert('Sucesso', 'Partida X1 iniciada via P2P!'); setGameMode('online'); setScreen('game'); engineRef.current.reset(); } }
                    ]);
                  }}
                >
                  <Text style={styles.btnTextSmall}>Convidar X1</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.btnSecondary} onPress={() => { setGameMode('bots'); setScreen('game'); engineRef.current.reset(); }}>
            <Text style={styles.btnText}>⚠️ Cair para Bots (Fallback)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnPrimary} onPress={() => setScreen('menu')}>
            <Text style={styles.btnText}>Voltar ao Menu</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'game' && (
        <View style={styles.gameContainer}>
          <View style={styles.topHud}>
            <Text style={styles.hudText}>HP: {gameState.hp} | Cobertura: 100%</Text>
            <Text style={styles.hudText}>Munição: {gameState.ammo}/90</Text>
            <Text style={styles.hudText}>K: {gameState.kills} | D: {gameState.deaths}</Text>
          </View>

          <View style={styles.crosshairContainer}>
            <View style={styles.crosshairDot} />
          </View>

          <View style={styles.logBox}>
            {hudLogs.map((log, idx) => (
              <Text key={idx} style={styles.logText}>{log}</Text>
            ))}
          </View>

          <View style={styles.touchControls}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleShoot}>
              <Text style={styles.btnText}>💥 ATIRAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnReload} onPress={handleReload}>
              <Text style={styles.btnText}>🔄 RECARREGAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnExit} onPress={() => setScreen('menu')}>
              <Text style={styles.btnText}>❌ SAIR</Text>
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
    backgroundColor: '#0F172A',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  containerPadded: {
    flex: 1,
    padding: 20,
  },
  gameContainer: {
    flex: 1,
    backgroundColor: '#1E293B',
    justifyContent: 'space-between',
    padding: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 30,
    textAlign: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginVertical: 10,
  },
  btnPrimary: {
    backgroundColor: '#0284C7',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
  },
  btnSecondary: {
    backgroundColor: '#334155',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  tabBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    padding: 12,
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 4,
  },
  tabActive: {
    backgroundColor: '#0284C7',
  },
  listContainer: {
    flex: 1,
    marginVertical: 10,
  },
  itemCard: {
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 8,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#334155',
  },
  itemCardSelected: {
    borderColor: '#38BDF8',
    backgroundColor: '#0F172A',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  itemDesc: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 8,
    marginVertical: 6,
  },
  btnSmall: {
    backgroundColor: '#10B981',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  btnTextSmall: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  topHud: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    padding: 10,
    borderRadius: 6,
  },
  hudText: {
    color: '#F8FAFC',
    fontWeight: 'bold',
    fontSize: 14,
  },
  crosshairContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairDot: {
    width: 8,
    height: 8,
    backgroundColor: '#38BDF8',
    borderRadius: 4,
  },
  logBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    padding: 8,
    borderRadius: 6,
    height: 80,
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  logText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  touchControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionBtn: {
    backgroundColor: '#EF4444',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  actionBtnReload: {
    backgroundColor: '#F59E0B',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  actionBtnExit: {
    backgroundColor: '#64748B',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
  }
});
