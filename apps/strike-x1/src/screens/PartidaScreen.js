import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Audio } from 'expo-av';

const { width, height } = Dimensions.get('window');

export default function PartidaScreen({ route, navigation }) {
  const { mode = 'bots', loadout = {} } = route.params || {};
  const [hp, setHp] = useState(100);
  const [armor, setArmor] = useState(100);
  const [ammo, setAmmo] = useState(30);
  const [scoreT, setScoreT] = useState(0);
  const [scoreCT, setScoreCT] = useState(0);
  const [round, setRound] = useState(1);
  const [matchStatus, setMatchStatus] = useState('EM ANDAMENTO');
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const soundRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function playBackgroundSound() {
      try {
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/somTatico.mp3'),
          { shouldPlay: true, isLooping: true, volume: 0.5 }
        );
        soundRef.current = sound;
        if (!isMounted) {
          await sound.unloadAsync();
        }
      } catch (error) {
        console.log('Audio background simulation:', error);
      }
    }

    if (soundEnabled) {
      playBackgroundSound();
    }

    const timer = setInterval(() => {
      if (!isMounted) return;
    }, 1000);

    return () => {
      isMounted = false;
      clearInterval(timer);
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, [soundEnabled]);

  const handleShoot = () => {
    if (ammo > 0) {
      setAmmo(prev => prev - 1);
    }
  };

  const handleReload = () => {
    setAmmo(30);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (soundRef.current) {
      if (soundEnabled) {
        soundRef.current.pauseAsync();
      } else {
        soundRef.current.playAsync();
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#151718" />
      
      {/* Top HUD */}
      <View style={styles.hudTop}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>◀ SAIR</Text>
        </TouchableOpacity>
        
        <View style={styles.scoreBoard}>
          <Text style={styles.scoreText}>TR {scoreT} : {scoreCT} CT</Text>
          <Text style={styles.roundText}>Round {round} ({mode.toUpperCase()})</Text>
        </View>

        <TouchableOpacity onPress={toggleSound} style={styles.soundButton}>
          <Text style={styles.soundText}>{soundEnabled ? '🔊' : '🔇'}</Text>
        </TouchableOpacity>
      </View>

      {/* Arena / Central View */}
      <View style={styles.arenaContainer}>
        <View style={styles.crosshair}>
          <View style={styles.crosshairH} />
          <View style={styles.crosshairV} />
        </View>
        <Text style={styles.statusText}>{matchStatus}</Text>
      </View>

      {/* Bottom HUD & Controls */}
      <View style={styles.hudBottom}>
        <View style={styles.statsContainer}>
          <Text style={styles.statLabel}>HP: {hp}</Text>
          <Text style={styles.statLabel}>ARM: {armor}</Text>
          <Text style={styles.statLabel}>AMMO: {ammo}/90</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleReload}>
            <Text style={styles.btnText}>RECARREGAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, styles.shootBtn]} onPress={handleShoot}>
            <Text style={styles.shootText}>ATIRAR</Text>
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
  hudTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2D2F',
  },
  backButton: {
    padding: 8,
  },
  backText: {
    color: '#00FF66',
    fontWeight: 'bold',
    fontSize: 14,
  },
  scoreBoard: {
    alignItems: 'center',
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  roundText: {
    color: '#8A9A86',
    fontSize: 12,
  },
  soundButton: {
    padding: 8,
  },
  soundText: {
    fontSize: 18,
  },
  arenaContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1D1F',
    position: 'relative',
  },
  crosshair: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshairH: {
    position: 'absolute',
    width: 20,
    height: 2,
    backgroundColor: 'rgba(0, 255, 102, 0.7)',
  },
  crosshairV: {
    position: 'absolute',
    width: 2,
    height: 20,
    backgroundColor: 'rgba(0, 255, 102, 0.7)',
  },
  statusText: {
    position: 'absolute',
    top: 20,
    color: '#00FF66',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  hudBottom: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#2A2D2F',
    backgroundColor: '#151718',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  statLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#2A2D2F',
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 6,
    marginHorizontal: 5,
  },
  shootBtn: {
    backgroundColor: '#00FF66',
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  shootText: {
    color: '#151718',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
