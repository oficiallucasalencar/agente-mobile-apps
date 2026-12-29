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
      setDisplay(prev => (prev === '0' ? value : prev + value));
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleCalculate = () => {
    try {
      const fullExpr = equation + display;
      const result = eval(fullExpr);
      setDisplay(String(result));
      setEquation('');
    } catch (error) {
      setDisplay('Erro');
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
      <View style={styles.displayContainer}>
        <Text style={styles.equationText}>{equation}</Text>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button) => (
              <TouchableOpacity
                key={button}
                style={[
                  styles.button,
                  ['/', '*', '-', '+', '='].includes(button) && styles.operatorButton,
                  button === 'C' && styles.clearButton,
                  button === '0' && styles.zeroButton
                ]}
                onPress={() => {
                  if (button === 'C') handleClear();
                  else if (button === '=') handleCalculate();
                  else handlePress(button);
                }}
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
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    padding: 24,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    minHeight: 160,
  },
  equationText: {
    color: '#888',
    fontSize: 20,
    marginBottom: 8,
  },
  displayText: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  buttonsContainer: {
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2d2d2d',
    width: 75,
    height: 75,
    borderRadius: 37.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    backgroundColor: '#a6a6a6',
  },
  zeroButton: {
    width: 162,
    alignItems: 'flex-start',
    paddingLeft: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
  },
});
