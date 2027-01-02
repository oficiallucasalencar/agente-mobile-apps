import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  SafeAreaView
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function PartidaScreen({ navigation, route }) {
  const [hp, setHp] = useState(100);
  const [ammo, setAmmo] = useState(30);
  const [score, setScore] = useState({ t: 0, ct: 0 });
  const [roundTime, setRoundTime] = useState(120);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoundTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleShoot = () => {
    if (ammo > 0) {
      setAmmo(ammo - 1);
    }
  };

  const handleReload = () => {
    setAmmo(30);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#151718" />
      <View style={styles.header}>
        <Text style={styles.scoreText}>T: {score.t} | CT: {score.ct}</Text>
        <Text style={styles.timerText}>0{Math.floor(roundTime / 60)}:{roundTime % 60 < 10 ? '0' : ''}{roundTime % 60}</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.exitButton}>
          <Text style={styles.exitButtonText}>SAIR</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.arenaContainer}>
        <View style={styles.radarHUD}>
          <Text style={styles.radarText}>RADAR TÁTICO</Text>
        </View>
        <View style={styles.centerCrosshair}>
          <Text style={styles.crosshairText}>+</Text>
        </View>
      </View>

      <View style={styles.hudFooter}>
        <View style={styles.statsBox}>
          <Text style={styles.hudText}>HP: {hp}</Text>
          <Text style={styles.hudText}>MUN: {ammo}/90</Text>
        </View>
        <View style={styles.actionsBox}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleReload}>
            <Text style={styles.btnText}>RECARREGAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.shootBtn]} onPress={handleShoot}>
            <Text style={styles.btnText}>ATIRAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#151718',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1c1f21',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2e30',
  },
  scoreText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  timerText: {
    color: '#00ffcc',
    fontWeight: 'bold',
    fontSize: 16,
  },
  exitButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#ff4444',
    borderRadius: 4,
  },
  exitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  arenaContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  radarHUD: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 90,
    height: 90,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderWidth: 1,
    borderColor: '#00ffcc',
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarText: {
    color: '#00ffcc',
    fontSize: 9,
    fontWeight: 'bold',
  },
  centerCrosshair: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairText: {
    color: '#00ffcc',
    fontSize: 32,
    fontWeight: '300',
  },
  hudFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#1c1f21',
    borderTopWidth: 1,
    borderTopColor: '#2a2e30',
  },
  statsBox: {
    justifyContent: 'center',
  },
  hudText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  actionsBox: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    backgroundColor: '#2a2e30',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shootBtn: {
    backgroundColor: '#00ffcc',
  },
  btnText: {
    color: '#151718',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
