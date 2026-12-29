import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Ionicons } from '@expo/vector-icons';

const GRID_SIZE = 20;

export default function App() {
  const [snake, setSnake] = useState([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const dimension = Dimensions.get('window');
  const [boardSize, setBoardSize] = useState({ width: 300, height: 300 });

  useEffect(() => {
    async function lockOrientation() {
      try {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
      } catch (e) {
        console.log(e);
      }
    }
    lockOrientation();
    
    const h = Math.min(dimension.height, dimension.width) * 0.8;
    setBoardSize({ width: h, height: h });
  }, []);

  const generateFood = (currentSnake) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const collision = currentSnake.some(part => part.x === newFood.x && part.y === newFood.y);
      if (!collision) break;
    }
    return newFood;
  };

  const resetGame = () => {
    const initialSnake = [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 }
    ];
    setSnake(initialSnake);
    setFood(generateFood(initialSnake));
    setDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const interval = setInterval(() => {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };

        if (direction === 'UP') head.y -= 1;
        if (direction === 'DOWN') head.y += 1;
        if (direction === 'LEFT') head.x -= 1;
        if (direction === 'RIGHT') head.x += 1;

        if (head.x < 0) head.x = GRID_SIZE - 1;
        if (head.x >= GRID_SIZE) head.x = 0;
        if (head.y < 0) head.y = GRID_SIZE - 1;
        if (head.y >= GRID_SIZE) head.y = 0;

        const selfCollision = prevSnake.slice(1).some(part => part.x === head.x && part.y === head.y);
        if (selfCollision) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        let newSnake = [head, ...prevSnake];

        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isPlaying, isGameOver, direction, food]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.header}>
        <Text style={styles.title}>🧬 Jogo da Célula</Text>
        <Text style={styles.score}>Pontos: {score}</Text>
      </View>

      <View style={[styles.board, { width: boardSize.width, height: boardSize.height }]}>
        {boardSize.width > 0 && snake.map((part, index) => {
          const w = boardSize.width / GRID_SIZE;
          const h = boardSize.height / GRID_SIZE;
          return (
            <View
              key={index}
              style={[
                styles.snakePart,
                {
                  left: part.x * w,
                  top: part.y * h,
                  width: w,
                  height: h,
                  backgroundColor: index === 0 ? '#4ade80' : '#22c55e'
                }
              ]}
            />
          );
        })}

        {boardSize.width > 0 && (
          <View
            style={[
              styles.food,
              {
                left: food.x * (boardSize.width / GRID_SIZE),
                top: food.y * (boardSize.height / GRID_SIZE),
                width: boardSize.width / GRID_SIZE,
                height: boardSize.height / GRID_SIZE
              }
            ]}
          />
        )}

        {!isPlaying && (
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>
              {isGameOver ? 'Fim de Jogo!' : 'Pronto para começar?'}
            </Text>
            <TouchableOpacity style={styles.button} onPress={resetGame}>
              <Text style={styles.buttonText}>{isGameOver ? 'Jogar de Novo' : 'Iniciar'}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {isPlaying && (
        <View style={styles.controls}>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'DOWN' && setDirection('UP')}>
              <Ionicons name="chevron-up" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'RIGHT' && setDirection('LEFT')}>
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'LEFT' && setDirection('RIGHT')}>
              <Ionicons name="chevron-forward" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'UP' && setDirection('DOWN')}>
              <Ionicons name="chevron-down" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 5
  },
  title: {
    color: '#38bdf8',
    fontSize: 18,
    fontWeight: 'bold'
  },
  score: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: 'bold'
  },
  board: {
    backgroundColor: '#1e293b',
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#334155'
  },
  snakePart: {
    position: 'absolute',
    borderRadius: 4
  },
  food: {
    position: 'absolute',
    backgroundColor: '#ef4444',
    borderRadius: 8
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  overlayText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15
  },
  button: {
    backgroundColor: '#38bdf8',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8
  },
  buttonText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold'
  },
  controls: {
    position: 'absolute',
    right: 30,
    bottom: 20,
    alignItems: 'center'
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  controlBtn: {
    backgroundColor: 'rgba(56, 189, 248, 0.2)',
    width: 45,
    height: 45,
    margin: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#38bdf8'
  }
});
