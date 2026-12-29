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
      setDisplay(prev => prev === '0' ? value : prev + value);
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const calculate = () => {
    try {
      const fullExpr = equation + display;
      // eslint-disable-next-line no-eval
      const result = eval(fullExpr.replace(/x/g, '*'));
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Erro');
      setEquation('');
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
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>{display}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((button, btnIndex) => {
              let btnStyle = styles.button;
              let textStyle = styles.buttonText;

              if (['/', '*', '-', '+', '='].includes(button)) {
                btnStyle = [styles.button, styles.operatorButton];
              } else if (button === 'C') {
                btnStyle = [styles.button, styles.clearButton];
                textStyle = [styles.buttonText, styles.clearButtonText];
              } else if (button === '0') {
                btnStyle = [styles.button, styles.zeroButton];
              }

              return (
                <TouchableOpacity
                  key={btnIndex}
                  style={btnStyle}
                  onPress={() => {
                    if (button === 'C') clear();
                    else if (button === '=') calculate();
                    else handlePress(button);
                  }}
                >
                  <Text style={textStyle}>{button}</Text>
                </TouchableOpacity>
              );
            })}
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
    padding: 12,
    backgroundColor: '#1e1e1e',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: '22%',
    backgroundColor: '#2d2d2d',
    justifyContent: 'center',
    alignment: 'center',
    alignItems: 'center',
    borderRadius: 16,
    margin: 4,
  },
  zeroButton: {
    flex: 2,
    maxWidth: '48%',
  },
  operatorButton: {
    backgroundColor: '#ff9500',
  },
  clearButton: {
    backgroundColor: '#3a3a3c',
  },
  buttonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
  },
  clearButtonText: {
    color: '#ff453a',
  },
});
