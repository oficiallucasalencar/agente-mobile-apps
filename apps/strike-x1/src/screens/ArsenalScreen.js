import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { ARMAS, EQUIPAMENTOS, FACCIOES, CLASSES } from '../game/loadout';

export default function ArsenalScreen({ armaAtivaId, onSelecionarArma, onVoltar }) {
  const [faccaoSelecionada, setFaccaoSelecionada] = useState(FACCIOES.TERRORISTAS);
  const [classeSelecionada, setClasseSelecionada] = useState(CLASSES[0]);
  const [dinheiro, setDinheiro] = useState(5000);
  const [loadoutAtual, setLoadoutAtual] = useState(['ak47', 'glock']);

  const armasFiltradas = ARMAS.filter(a => a.faccao === 'AMBOS' || a.faccao === faccaoSelecionada);

  const comprarItem = (item) => {
    if (dinheiro >= item.preco) {
      setDinheiro(dinheiro - item.preco);
      if (!loadoutAtual.includes(item.id)) {
        setLoadoutAtual([...loadoutAtual, item.id]);
      }
      if (onSelecionarArma && item.tipo !== 'Granada' && item.tipo !== 'Colete') {
        onSelecionarArma(item.id);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.botaoVoltar} onPress={onVoltar}>
          <Text style={styles.textoVoltar}>{'< Voltar'}</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>ARSENAL & LOADOUT</Text>
        <Text style={styles.dinheiro}>${dinheiro}</Text>
      </View>

      <View style={styles.seletorContainer}>
        <TouchableOpacity 
          style={[styles.botaoSeletor, faccaoSelecionada === FACCIOES.TERRORISTAS && styles.ativo]} 
          onPress={() => setFaccaoSelecionada(FACCIOES.TERRORISTAS)}>
          <Text style={styles.textoSeletor}>Terroristas</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.botaoSeletor, faccaoSelecionada === FACCIOES.CT && styles.ativo]} 
          onPress={() => setFaccaoSelecionada(FACCIOES.CT)}>
          <Text style={styles.textoSeletor}>Contra-Terroristas</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.lista}>
        <Text style={styles.secaoTitulo}>Armas Disponíveis</Text>
        {armasFiltradas.map(arma => {
          const equipada = armaAtivaId === arma.id || loadoutAtual.includes(arma.id);
          return (
            <TouchableOpacity 
              key={arma.id} 
              style={[styles.cardArma, equipada && styles.cardEquipado]}
              onPress={() => comprarItem(arma)}>
              <View>
                <Text style={styles.nomeArma}>{arma.nome}</Text>
                <Text style={styles.infoArma}>{arma.tipo} | Dano: {arma.dano}</Text>
              </View>
              <Text style={styles.precoArma}>${arma.preco}</Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.secaoTitulo}>Equipamentos</Text>
        {EQUIPAMENTOS.map(eq => (
          <TouchableOpacity 
            key={eq.id} 
            style={styles.cardArma}
            onPress={() => comprarItem(eq)}>
            <Text style={styles.nomeArma}>{eq.nome}</Text>
            <Text style={styles.precoArma}>${eq.preco}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 30 },
  botaoVoltar: { padding: 8 },
  textoVoltar: { color: '#FF4444', fontWeight: 'bold' },
  titulo: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },
  dinheiro: { color: '#4BB543', fontSize: 18, fontWeight: 'bold' },
  seletorContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
  botaoSeletor: { paddingVertical: 8, paddingHorizontal: 16, backgroundColor: '#222', borderRadius: 4 },
  ativo: { backgroundColor: '#FF4444' },
  textoSeletor: { color: '#FFF', fontWeight: 'bold' },
  lista: { flex: 1 },
  secaoTitulo: { color: '#888', fontSize: 14, marginVertical: 10, textTransform: 'uppercase', letterSpacing: 1 },
  cardArma: { backgroundColor: '#1E2224', padding: 12, borderRadius: 6, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardEquipado: { borderWidth: 1, borderColor: '#4BB543' },
  nomeArma: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  infoArma: { color: '#AAA', fontSize: 12, marginTop: 4 },
  precoArma: { color: '#4BB543', fontSize: 16, fontWeight: 'bold' }
});
