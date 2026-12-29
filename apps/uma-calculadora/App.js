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

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const calculate = () => {
    try {
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation('');
    } catch (error) {
      setDisplay('Erro');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.resultContainer}>
        <Text style={styles.equationText}>{equation}</Text>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={clear}><Text style={styles.buttonText}>C</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('/')}><Text style={styles.buttonText}>÷</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('*')}><Text style={styles.buttonText}>×</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('7')}><Text style={styles.buttonText}>7</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('8')}><Text style={styles.buttonText}>8</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('9')}><Text style={styles.buttonText}>9</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('-')}><Text style={styles.buttonText}>-</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('4')}><Text style={styles.buttonText}>4</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('5')}><Text style={styles.buttonText}>5</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('6')}><Text style={styles.buttonText}>6</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.actionButton]} onPress={() => handlePress('+')}><Text style={styles.buttonText}>+</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('1')}><Text style={styles.buttonText}>1</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('2')}><Text style={styles.buttonText}>2</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('3')}><Text style={styles.buttonText}>3</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.equalsButton]} onPress={calculate}><Text style={styles.buttonText}>=</Text></TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.zeroButton]} onPress={() => handlePress('0')}><Text style={styles.buttonText}>0</Text></TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handlePress('.')}><Text style={styles.buttonText}>.</Text></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#171717', justifyContent: 'flex-end' },
  resultContainer: { padding: 24, justifyContent: 'flex-end', alignItems: 'flex-end', minHeight: 160 },
  equationText: { color: '#888', fontSize: 20, marginBottom: 8 },
  displayText: { color: '#fff', fontSize: 48, fontWeight: 'bold' },
  buttonsContainer: { paddingBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12 },
  button: { backgroundColor: '#333', width: '22%', aspectRatio: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 16 },
  actionButton: { backgroundColor: '#ff9500' },
  equalsButton: { backgroundColor: '#34c759', height: 'auto', aspectRatio: 0.48 },
  zeroButton: { width: '48%' },
  buttonText: { color: '#fff', fontSize: 24, fontWeight: '600' }
});
