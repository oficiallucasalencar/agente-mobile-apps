import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ArsenalScreen from './src/screens/ArsenalScreen';
import PartidaScreen from './src/screens/PartidaScreen';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('menu');
  const [modoJogo, setModoJogo] = useState('bots');
  const [faccao, setFaccao] = useState('terroristas');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {telaAtual === 'menu' && (
        <View style={styles.menuContainer}>
          <Text style={styles.titulo}>STRIKE X1</Text>
          <Text style={styles.subtitulo}>FPS TÁTICO MODULAR</Text>

          <TouchableOpacity style={styles.botao} onPress={() => { setModoJogo('bots'); setTelaAtual('arsenal'); }}>
            <Text style={styles.textoBotao}>JOGAR VS BOTS (OFFLINE)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botao} onPress={() => { setModoJogo('online'); setTelaAtual('arsenal'); }}>
            <Text style={styles.textoBotao}>MULTIPLAYER ONLINE</Text>
          </TouchableOpacity>
        </View>
      )}

      {telaAtual === 'arsenal' && (
        <ArsenalScreen 
          faccao={faccao} 
          onSalvarLoadout={() => setTelaAtual('partida')} 
        />
      )}

      {telaAtual === 'partida' && (
        <PartidaScreen 
          modo={modoJogo} 
          faccao={faccao} 
          onSair={() => setTelaAtual('menu')} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718' },
  menuContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  titulo: { color: '#00FF66', fontSize: 32, fontWeight: 'bold', marginBottom: 8, letterSpacing: 2 },
  subtitulo: { color: '#888', fontSize: 14, marginBottom: 40, letterSpacing: 1 },
  botao: { backgroundColor: '#22252A', borderWidth: 1, borderColor: '#00FF66', paddingVertical: 14, paddingHorizontal: 28, borderRadius: 8, marginBottom: 16, width: '80%', alignItems: 'center' },
  textoBotao: { color: '#00FF66', fontWeight: 'bold', fontSize: 14 }
});