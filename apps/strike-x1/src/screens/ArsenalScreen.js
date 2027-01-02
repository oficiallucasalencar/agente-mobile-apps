import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

const armasTerroristas = [
  { id: 't1', nome: 'Glock-18', tipo: 'Pistola', dano: 28, preco: 200 },
  { id: 't2', nome: 'AK-47', tipo: 'Rifle', dano: 85, preco: 2700 },
  { id: 't3', nome: 'Galil AR', tipo: 'Metralhadora', dano: 65, preco: 1800 }
];

const armasContra = [
  { id: 'ct1', nome: 'USP-S', tipo: 'Pistola', dano: 30, preco: 200 },
  { id: 'ct2', nome: 'M4A1', tipo: 'Rifle', dano: 80, preco: 3100 },
  { id: 'ct3', nome: 'Famas', tipo: 'Metralhadora', dano: 60, preco: 2050 }
];

export default function ArsenalScreen({ faccao = 'T', onSelectLoadout }) {
  const [selecionada, setSelecionada] = useState(null);
  const lista = faccao === 'T' ? armasTerroristas : armasContra;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>LOADOUT - {faccao === 'T' ? 'TERRORISTAS' : 'CONTRA-TERRORISTAS'}</Text>
      <ScrollView contentContainerStyle={styles.lista}>
        {lista.map((arma) => (
          <TouchableOpacity 
            key={arma.id} 
            style={[styles.card, selecionada?.id === arma.id && styles.cardAtivo]}
            onPress={() => setSelecionada(arma)}
          >
            <Text style={styles.nomeArma}>{arma.nome}</Text>
            <Text style={styles.detalhes}>Tipo: {arma.tipo} | Dano: {arma.dano} | Custo: ${arma.preco}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity 
        style={styles.botaoConfirmar}
        onPress={() => onSelectLoadout && onSelectLoadout(selecionada || lista[0])}
      >
        <Text style={styles.textoBotao}>CONFIRMAR LOADOUT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718', padding: 16 },
  titulo: { color: '#00FF66', fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  lista: { paddingBottom: 20 },
  card: { backgroundColor: '#202426', padding: 14, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#333' },
  cardAtivo: { borderColor: '#00FF66', backgroundColor: '#1e2b20' },
  nomeArma: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  detalhes: { color: '#AAA', fontSize: 12, marginTop: 4 },
  botaoConfirmar: { backgroundColor: '#00FF66', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  textoBotao: { color: '#000', fontWeight: 'bold', fontSize: 14 }
});