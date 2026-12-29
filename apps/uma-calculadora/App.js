import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handlePress = (value) => {
    if (['+', '-', '*', '/'].includes(value)) {
      setEquation(display + ' ' + value + ' ');
      setDisplay('0');
    } else {
      setDisplay(display === '0' ? value : display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleCalculate = () => {
    try {
      const fullExp = equation + display;
      const result = eval(fullExp.replace(/×/g, '*').replace(/÷/g, '/'));
      setDisplay(String(result));
      setEquation('');
    } catch (error) {
      setDisplay('Erro');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.displayContainer}>
        <Text style={styles.equationText}>{equation}</Text>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={handleClear}><Text style={styles.actionText}>C</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('/')}><Text style={styles.actionText}>÷</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('*')}><Text style={styles.actionText}>×</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('-')}><Text style={styles.actionText}>-</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('7')}><Text style={styles.text}>7</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('8')}><Text style={styles.text}>8</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('9')}><Text style={styles.text}>9</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('+')}><Text style={styles.actionText}>+</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('4')}><Text style={styles.text}>4</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('5')}><Text style={styles.text}>5</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('6')}><Text style={styles.text}>6</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.equalButton]} onPress={handleCalculate}><Text style={styles.equalText}>=</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('1')}><Text style={styles.text}>1</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('2')}><Text style={styles.text}>2</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('3')}><Text style={styles.text}>3</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('0')}><Text style={styles.text}>0</Text></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'flex-end' },
  displayContainer: { padding: 20, alignItems: 'flex-end' },
  equationText: { color: '#888', fontSize: 20, marginBottom: 5 },
  displayText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  buttonsContainer: { paddingBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  button: { width: '22%', aspectRatio: 1, backgroundColor: '#2d2d2d', justifyContent: 'center', alignItems: 'center', borderRadius: 12 },
  text: { color: '#fff', fontSize: 24 },
  actionButton: { backgroundColor: '#ff9800' },
  actionText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  equalButton: { backgroundColor: '#4caf50', gridRow: 'span 2' },
  equalText: { color: '#fff', fontSize: 28, fontWeight: 'bold' }
});