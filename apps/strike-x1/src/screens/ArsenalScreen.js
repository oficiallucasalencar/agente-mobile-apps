import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaStatusBar,
  SafeAreaView
} from 'react-native';

export default function ArsenalScreen({ navigation }) {
  const [faccao, setFaccao] = useState('CT');
  const [classe, setClasse] = useState('Assault');
  const [armaSelecionada, setArmaSelecionada] = useState('M4A1');

  const armas = {
    CT: {
      Assault: [{ id: 'M4A1', nome: 'M4A1-S', dano: '32', cadencia: 'Alta', preco: '$3100' }],
      Sniper: [{ id: 'AWP', nome: 'AWP Magnum', dano: '115', cadencia: 'Baixa', preco: '$4750' }],
      SMG: [{ id: 'MP5', nome: 'MP5-SD', dano: '24', cadencia: 'Muito Alta', preco: '$1500' }]
    },
    TR: {
      Assault: [{ id: 'AK47', nome: 'AK-47 Tactical', dano: '38', cadencia: 'Média', preco: '$2700' }],
      Sniper: [{ id: 'Scout', nome: 'Scout 08', dano: '85', cadencia: 'Média', preco: '$1700' }],
      SMG: [{ id: 'P90', nome: 'P90 Rush', dano: '22', cadencia: 'Extrema', preco: '$2350' }]
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ARSENAL TÁTICO</Text>
        <TouchableOpacity onPress={() => navigation && navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>VOLTAR</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, faccao === 'CT' && styles.activeTabCT]}
          onPress={() => setFaccao('CT')}
        >
          <Text style={styles.tabText}>CONTRA-TERRORISTAS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, faccao === 'TR' && styles.activeTabTR]}
          onPress={() => setFaccao('TR')}
        >
          <Text style={styles.tabText}>TERRORISTAS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionTitle}>SELECIONE A CLASSE</Text>
        <View style={styles.classesRow}>
          {['Assault', 'Sniper', 'SMG'].map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.classCard, classe === c && styles.activeClass]}
              onPress={() => setClasse(c)}
            >
              <Text style={styles.classText}>{c.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>ARMAMENTO DISPONÍVEL</Text>
        {(armas[faccao][classe] || []).map((arma) => (
          <TouchableOpacity
            key={arma.id}
            style={[styles.armaCard, armaSelecionada === arma.id && styles.activeArma]}
            onPress={() => setArmaSelecionada(arma.id)}
          >
            <View>
              <Text style={styles.armaNome}>{arma.nome}</Text>
              <Text style={styles.armaInfo}>Dano: {arma.dano} | Cadência: {arma.cadencia}</Text>
            </View>
            <Text style={styles.armaPreco}>{arma.preco}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2b2f33',
  },
  title: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  backBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#2b2f33',
    borderRadius: 4,
  },
  backText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#2b2f33',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#1a1d1f',
  },
  activeTabCT: {
    borderBottomWidth: 3,
    borderBottomColor: '#3498db',
  },
  activeTabTR: {
    borderBottomWidth: 3,
    borderBottomColor: '#e74c3c',
  },
  tabText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  scroll: {
    padding: 16,
  },
  sectionTitle: {
    color: '#8b9bb4',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 10,
    letterSpacing: 1,
  },
  classesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  classCard: {
    flex: 1,
    backgroundColor: '#1e2226',
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2b2f33',
  },
  activeClass: {
    borderColor: '#f1c40f',
    backgroundColor: '#262b30',
  },
  classText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  armaCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1e2226',
    padding: 16,
    borderRadius: 6,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2b2f33',
  },
  activeArma: {
    borderColor: '#2ecc71',
    backgroundColor: '#22282c',
  },
  armaNome: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  armaInfo: {
    color: '#8b9bb4',
    fontSize: 12,
  },
  armaPreco: {
    color: '#f1c40f',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
