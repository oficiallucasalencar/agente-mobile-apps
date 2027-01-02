import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { FACTIONS, CLASSES, getLoadout } from '../game/loadout';

export default function ArsenalScreen({ navigation }) {
  const [faction, setFaction] = useState(FACTIONS.TERRORIST);
  const [selectedClass, setSelectedClass] = useState(CLASSES.ASSAULT);

  const currentLoadout = getLoadout(faction, selectedClass);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ARSENAL & LOADOUT</Text>
      
      <View style={styles.row}>
        <TouchableOpacity 
          style={[styles.btn, faction === FACTIONS.TERRORIST && styles.activeBtn]} 
          action={() => {}}
          onPress={() => setFaction(FACTIONS.TERRORIST)}>
          <Text style={styles.btnText}>Terroristas</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.btn, faction === FACTIONS.COUNTER && styles.activeBtn]} 
          onPress={() => setFaction(FACTIONS.COUNTER)}>
          <Text style={styles.btnText}>Contra-Terroristas</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        {[CLASSES.ASSAULT, CLASSES.SNIPER, CLASSES.SUPPORT].map((cls) => (
          <TouchableOpacity 
            key={cls}
            style={[styles.classBtn, selectedClass === cls && styles.activeBtn]}
            onPress={() => setSelectedClass(cls)}>
            <Text style={styles.btnText}>{cls.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.loadoutCard}>
        <Text style={styles.cardTitle}>Loadout Atual ({faction.toUpperCase()} - {selectedClass.toUpperCase()})</Text>
        <Text style={styles.itemText}>Principal: {currentLoadout.primary}</Text>
        <Text style={styles.itemText}>Secundária: {currentLoadout.secondary}</Text>
        <Text style={styles.itemText}>Colete: {currentLoadout.armor ? 'Sim' : 'Não'}</Text>
        <Text style={styles.itemText}>Capacete: {currentLoadout.helmet ? 'Sim' : 'Não'}</Text>
        <Text style={styles.itemText}>Granada Gás: {currentLoadout.gasGrenade}</Text>
        <Text style={styles.itemText}>Granada Explosiva: {currentLoadout.fragGrenade}</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation && navigation.goBack ? navigation.goBack() : null}>
        <Text style={styles.btnText}>Voltar ao Menu</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718', padding: 20 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, letterSpacing: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  btn: { flex: 1, backgroundColor: '#222', padding: 12, alignItems: 'center', marginHorizontal: 5, borderRadius: 4, borderWidth: 1, borderColor: '#333' },
  classBtn: { flex: 1, backgroundColor: '#222', padding: 10, alignItems: 'center', marginHorizontal: 3, borderRadius: 4, borderWidth: 1, borderColor: '#333' },
  activeBtn: { backgroundColor: '#c0392b', borderColor: '#e74c3c' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  loadoutCard: { backgroundColor: '#1e2224', padding: 15, borderRadius: 6, borderWidth: 1, borderColor: '#333', marginTop: 10 },
  cardTitle: { color: '#e74c3c', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  itemText: { color: '#ccc', fontSize: 14, marginBottom: 6 },
  backBtn: { backgroundColor: '#333', padding: 15, alignItems: 'center', marginTop: 30, borderRadius: 4 }
});
