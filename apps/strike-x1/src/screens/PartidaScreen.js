import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function PartidaScreen({ arma, onVoltar }) {
  const [vida, setVida] = useState(100);
  const [municao, setMunicao] = useState(30);
  const [placar, setPlacar] = useState({ tr: 0, ct: 0 });

  const disparar = () => {
    if (municao > 0) setMunicao(municao - 1);
  };

  const recarregar = () => {
    setMunicao(30);
  };

  return (
    <View style={styles.container}>
      <View style={styles.hudTopo}>
        <TouchableOpacity onPress={onVoltar} style={styles.botaoSair}>
          <Text style={styles.textoBotaoSair}>X</Text>
        </TouchableOpacity>
        <Text style={styles.placarTexto}>TR {placar.tr} : {placar.ct} CT</Text>
        <Text style={styles.armaTexto}>Arma: {arma || 'Padrão'}</Text>
      </View>

      <View style={styles.arenaCentro}>
        <View style={styles.crosshair}>
          <View style={styles.crosshairH} />
          <View style={styles.crosshairV} />
        </View>
        <Text style={styles.radioTexto}>Rádio: "Inimigo avistado no Bombsite B!"</Text>
      </View>

      <View style={styles.hudInferior}>
        <View style={styles.statusContainer}>
          <Text style={styles.statusTexto}>VIDA: {vida}</Text>
          <Text style={styles.statusTexto}>MUNIÇÃO: {municao}/90</Text>
        </View>

        <View style={styles.botoesAcao}>
          <TouchableOpacity style={styles.botaoAcao} onPress={recarregar}>
            <Text style={styles.textoAcao}>RECARREGAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.botaoAcao, styles.botaoTiro]} onPress={disparar}>
            <Text style={styles.textoAcaoTiro}>ATIRAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0C0E' },
  hudTopo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 40, backgroundColor: 'rgba(0,0,0,0.6)' },
  botaoSair: { padding: 8, backgroundColor: '#FF4444', borderRadius: 4 },
  textoBotaoSair: { color: '#FFF', fontWeight: 'bold' },
  placarTexto: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  armaTexto: { color: '#AAA', fontSize: 12 },
  arenaCentro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  crosshair: { width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  crosshairH: { width: 20, height: 2, backgroundColor: 'rgba(255,255,255,0.7)', position: 'absolute' },
  crosshairV: { width: 2, height: 20, backgroundColor: 'rgba(255,255,255,0.7)', position: 'absolute' },
  radioTexto: { color: '#4BB543', position: 'absolute', bottom: 20, fontSize: 12, backgroundColor: 'rgba(0,0,0,0.5)', padding: 6, borderRadius: 4 },
  hudInferior: { padding: 16, backgroundColor: 'rgba(0,0,0,0.8)' },
  statusContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  statusTexto: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  botoesAcao: { flexDirection: 'row', justifyContent: 'space-between' },
  botaoAcao: { backgroundColor: '#333', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 6, flex: 1, marginRight: 8, alignItems: 'center' },
  botaoTiro: { backgroundColor: '#FF4444', marginRight: 0 },
  textoAcao: { color: '#FFF', fontWeight: 'bold', fontSize: 12 },
  textoAcaoTiro: { color: '#FFF', fontWeight: 'bold', fontSize: 14 }
});
