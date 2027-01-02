import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, SafeAreaView } from 'react-native';
import { jogoEngine } from '../game/engineLocal';

const { width, height } = Dimensions.get('window');

export default function PartidaScreen({ navigation, route }) {
  const modo = route?.params?.modo || 'bots';
  const [estadoJogo, setEstadoJogo] = useState(jogoEngine.getEstado());

  useEffect(() => {
    jogoEngine.iniciar(modo, (novoEstado) => {
      setEstadoJogo({ ...novoEstado });
    });
    return () => {
      jogoEngine.parar();
    };
  }, [modo]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.botaoVoltar}>
          <Text style={styles.textoBotaoVoltar}>SAIR</Text>
        </TouchableOpacity>
        <Text style={styles.tituloHeader}>MODO: {modo.toUpperCase()}</Text>
        <Text style={styles.textoPlacar}>TR {estadoJogo.placarTR} x {estadoJogo.placarCT} CT</Text>
      </View>

      <View style={styles.arenaContainer}>
        <Text style={styles.textoArena}>SIMULAÇÃO DE COMBATE 3D / TÁTICO</Text>
        <Text style={styles.textoInfo}>HP: {estadoJogo.jogadorHP} | Colete: {estadoJogo.jogadorColete}</Text>
      </View>

      <View style={styles.hudControles}>
        <TouchableOpacity style={styles.botaoAcao} onPress={() => jogoEngine.atirar()}>
          <Text style={styles.textoAcao}>FOGO</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoAcao} onPress={() => jogoEngine.recarregar()}>
          <Text style={styles.textoAcao}>RECARREGAR</Text>
        </TouchableOpacity>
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
    padding: 10,
    backgroundColor: '#1F2325',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  botaoVoltar: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#D9534F',
    borderRadius: 4,
  },
  textoBotaoVoltar: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  tituloHeader: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  textoPlacar: {
    color: '#5CB85C',
    fontWeight: 'bold',
    fontSize: 14,
  },
  arenaContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoArena: {
    color: '#AAA',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  textoInfo: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hudControles: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#1F2325',
  },
  botaoAcao: {
    backgroundColor: '#F0AD4E',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 6,
  },
  textoAcao: {
    color: '#151718',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
