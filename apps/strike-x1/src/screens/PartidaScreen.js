import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { somTatico } from '../utils/somTatico';

const { width, height } = Dimensions.get('window');

export default function PartidaScreen({ modo = 'bots', loadout }) {
  const [vida, setVida] = useState(100);
  const [ammo, setAmmo] = useState(30);
  const [placar, setPlacar] = useState({ t: 0, ct: 0 });

  const disparar = () => {
    if (ammo > 0) {
      setAmmo(ammo - 1);
      somTatico.playTiro();
    } else {
      somTatico.playRecarga();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.hudTopo}>
        <Text style={styles.textoHud}>MODO: {modo.toUpperCase()}</Text>
        <Text style={styles.textoHud}>T: {placar.t} | CT: {placar.ct}</Text>
      </View>
      
      <View style={styles.arenaCentro}>
        <Text style={styles.avisoArena}>[ ARENA 3D / TÁTICO ]</Text>
        <Text style={styles.armaAtual}>Arma: {loadout?.nome || 'Padrão'}</Text>
      </View>

      <View style={styles.hudInferior}>
        <View style={styles.statusBox}>
          <Text style={styles.statusTxt}>HP: {vida}</Text>
          <Text style={styles.statusTxt}>AMMO: {ammo}/30</Text>
        </View>
        <View style={styles.controles}>
          <TouchableOpacity style={styles.botaoAcao} onPress={disparar}>
            <Text style={styles.txtBotao}>ATIRAR</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.botaoAcao} onPress={() => { setAmmo(30); somTatico.playRecarga(); }}>
            <Text style={styles.txtBotao}>RECARREGAR</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151718', justifyContent: 'space-between', padding: 16 },
  hudTopo: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
  textoHud: { color: '#00FF66', fontWeight: 'bold', fontSize: 14 },
  arenaCentro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avisoArena: { color: '#888', fontSize: 16, marginBottom: 10 },
  armaAtual: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  hudInferior: { marginBottom: 20 },
  statusBox: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  statusTxt: { color: '#00FF66', fontWeight: 'bold', fontSize: 16 },
  controles: { flexDirection: 'row', justifyContent: 'space-between' },
  botaoAcao: { flex: 1, backgroundColor: '#202426', padding: 16, marginHorizontal: 5, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#00FF66' },
  txtBotao: { color: '#00FF66', fontWeight: 'bold', fontSize: 14 }
});