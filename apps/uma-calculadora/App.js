import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handlePress = (value) => {
    if (value === 'C') {
      setDisplay('0');
      setEquation('');
    } else if (value === '=') {
      try {
        const evalResult = eval(equation + display);
        setDisplay(String(evalResult));
        setEquation('');
      } catch (e) {
        setDisplay('Erro');
        setEquation('');
      }
    } else if (['+', '-', '*', '/'].includes(value)) {
      setEquation(equation + display + ' ' + value + ' ');
      setDisplay('0');
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  const buttons = [
    ['C', '(', ')', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.resultContainer}>
        <Text style={styles.equationText}>{equation}</Text>
        <Text style={styles.resultText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button, btnIndex) => (
              <TouchableOpacity
                key={btnIndex}
                style={[styles.button, button === '=' && styles.equalButton]}
                onPress={() => handlePress(button)}
              >
                <Text style={styles.buttonText}>{button}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#171717', justifyContent: 'flex-end' },
  resultContainer: { padding: 20, justifyContent: 'flex-end', alignItems: 'flex-end', minHeight: 160 },
  equationText: { color: '#888', fontSize: 20, marginBottom: 10 },
  resultText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  buttonsContainer: { backgroundColor: '#212121', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  button: { width: 70, height: 70, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', borderRadius: 35 },
  equalButton: { backgroundColor: '#00adb5' },
  buttonText: { color: '#fff', fontSize: 24, fontWeight: '600' }
});
