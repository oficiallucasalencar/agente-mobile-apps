import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  ScrollView
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

const { width } = Dimensions.get('window');

const PALETTE = [
  '#FF3B30', '#FF9500', '#FFCC00', '#4CD964',
  '#5AC8FA', '#007AFF', '#5856D6', '#FF2D55',
  '#A2845E', '#8E8E93', '#FFFFFF', '#000000'
];

const DESENHOS = [
  {
    id: '1',
    titulo: 'Gatinho Fofo',
    paths: [
      { d: 'M50 150 C50 80, 150 80, 150 150 Z', fill: '#FFFFFF', stroke: '#000', strokeWidth: 3 },
      { d: 'M70 100 L50 60 L90 80 Z', fill: '#FFFFFF', stroke: '#000', strokeWidth: 3 },
      { d: 'M130 100 L150 60 L110 80 Z', fill: '#FFFFFF', stroke: '#000', strokeWidth: 3 }
    ]
  },
  {
    id: '2',
    titulo: 'Estrela Brilhante',
    paths: [
      { d: 'M100 20 L120 80 L180 80 L130 120 L150 180 L100 140 L50 180 L70 120 L20 80 L80 80 Z', fill: '#FFFFFF', stroke: '#000', strokeWidth: 3 }
    ]
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('galeria');
  const [selectedDesenho, setSelectedDesenho] = useState(null);
  const [selectedColor, setSelectedColor] = useState(PALETTE[0]);
  const [pathsState, setPathsState] = useState([]);

  useEffect(() => {
    if (selectedDesenho) {
      setPathsState(selectedDesenho.paths);
    }
  }, [selectedDesenho]);

  const handleSelectDesenho = (desenho) => {
    setSelectedDesenho(desenho);
    setCurrentScreen('editor');
  };

  const handleColorPath = (index) => {
    const newPaths = [...pathsState];
    newPaths[index].fill = selectedColor;
    setPathsState(newPaths);
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem(`desenho_${selectedDesenho.id}`, JSON.stringify(pathsState));
      Alert.alert('Sucesso', 'Desenho guardado com sucesso!');
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível guardar o desenho.');
    }
  };

  if (currentScreen === 'galeria') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🎨 Livro de Colorir</Text>
          <Text style={styles.headerSubtitle}>Escolhe um desenho para começar</Text>
        </View>
        <FlatList
          data={DESENHOS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.galeriaContainer}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => handleSelectDesenho(item)}
            >
              <View style={styles.cardPreview}>
                <Ionicons name="image-outline" size={40} color="#8E8E93" />
              </View>
              <Text style={styles.cardTitle}>{item.titulo}</Text>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.editorHeader}>
        <TouchableOpacity
          style={styles.btnVoltar}
          onPress={() => setCurrentScreen('galeria')}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.editorTitle}>{selectedDesenho?.titulo}</Text>
        <TouchableOpacity style={styles.btnSalvar} onPress={handleSave}>
          <Ionicons name="save-outline" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.canvasContainer}>
        <Svg height="300" width="300" viewBox="0 0 200 200">
          {pathsState.map((p, index) => (
            <Path
              key={index}
              d={p.d}
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth={p.strokeWidth}
              onPress={() => handleColorPath(index)}
            />
          ))}
        </Svg>
      </View>

      <View style={styles.paletaContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {PALETTE.map((color, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.colorButton,
                { backgroundColor: color },
                selectedColor === color && styles.selectedColorButton
              ]}
              onPress={() => setSelectedColor(color)}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  galeriaContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardPreview: {
    width: 120,
    height: 120,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  editorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  btnVoltar: {
    padding: 8,
  },
  editorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  btnSalvar: {
    padding: 8,
  },
  canvasContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    margin: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paletaContainer: {
    height: 80,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  selectedColorButton: {
    borderWidth: 3,
    borderColor: '#007AFF',
  },
});
