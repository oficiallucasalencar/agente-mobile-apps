import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { FACTIONS } from '../game/loadout';

export default function ArsenalScreen() {
  const [faction, setFaction] = useState('TR');
  const [selectedWeapon, setSelectedWeapon] = useState(FACTIONS.TR.weapons[0]);

  const currentFactionData = FACTIONS[faction];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ARSENAL TÁTICO</Text>
      <View style={styles.factionRow}>
        <TouchableOpacity 
          style={[styles.factionBtn, faction === 'TR' && styles.activeFaction]}
          onsetImage={() => {}}
          onPress={() => { setFaction('TR'); setSelectedWeapon(FACTIONS.TR.weapons[0]); }}
        >
          <Text style={styles.btnText}>Terroristas</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.factionBtn, faction === 'CT' && styles.activeFaction]}
          onPress={() => { setFaction('CT'); setSelectedWeapon(FACTIONS.CT.weapons[0]); }}
        >
          <Text style={styles.btnText}>Contra-Terroristas</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {currentFactionData.weapons.map(w => (
          <TouchableOpacity 
            key={w.id} 
            style={[styles.weaponCard, selectedWeapon.id === w.id && styles.activeCard]}
            onPress={() => setSelectedWeapon(w)}
          >
            <Text style={styles.weaponName}>{w.name}</Text>
            <Text style={styles.weaponInfo}>Dano: {w.damage} | Preço: ${w.price}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.previewBox}>
        <Text style={styles.previewTitle}>Equipado: {selectedWeapon.name}</Text>
        <Text style={styles.previewSub}>Tipo: {selectedWeapon.type.toUpperCase()} | Cadência: {selectedWeapon.fireRate} RPM</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718', padding: 16 },
  title: { color: '#FFF', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  factionRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  factionBtn: { paddingVertical: 10, paddingHorizontal: 20, backgroundColor: '#222', borderRadius: 4 },
  activeFaction: { backgroundColor: '#d9534f' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  list: { paddingBottom: 20 },
  weaponCard: { backgroundColor: '#1e2224', padding: 12, borderRadius: 6, marginBottom: 8 },
  activeCard: { borderWidth: 1, borderColor: '#d9534f' },
  weaponName: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  weaponInfo: { color: '#aaa', fontSize: 12, marginTop: 4 },
  previewBox: { backgroundColor: '#1c2022', padding: 16, borderRadius: 8, marginTop: 10 },
  previewTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  previewSub: { color: '#888', fontSize: 12, marginTop: 4 }
});
