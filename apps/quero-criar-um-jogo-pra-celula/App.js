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
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, isGameOver, direction, food]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <View style={styles.header}>
        <Text style={styles.title}>Celular Snake</Text>
        <Text style={styles.score}>Pontos: {score}</Text>
      </View>

      <View style={[styles.board, { width: boardSize.width, height: boardSize.height }]}>
        {snake.map((part, index) => {
          const pixelSize = boardSize.width / GRID_SIZE;
          return (
            <View
              key={index}
              style={[
                styles.snakePart,
                {
                  left: part.x * pixelSize,
                  top: part.y * pixelSize,
                  width: pixelSize,
                  height: pixelSize,
                }
              ]}
            />
          );
        })}

        <View
          style={[
            styles.food,
            {
              left: food.x * (boardSize.width / GRID_SIZE),
              top: food.y * (boardSize.width / GRID_SIZE),
              width: boardSize.width / GRID_SIZE,
              height: boardSize.width / GRID_SIZE,
            }
          ]}
        />

        {!isPlaying && (
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>{isGameOver ? 'FIM DE JOGO' : 'PRONTO?'}</Text>
            <TouchableOpacity style={styles.button} onPress={resetGame}>
              <Text style={styles.buttonText}>{isGameOver ? 'JOGAR NOVAMENTE' : 'INICIAR'}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {isPlaying && (
        <View style={styles.controls}>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'DOWN' && setDirection('UP')}>
              <Ionicons name="arrow-up" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'RIGHT' && setDirection('LEFT')}>
              <Ionicons name="arrow-back" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'LEFT' && setDirection('RIGHT')}>
              <Ionicons name="arrow-forward" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.controlRow}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'UP' && setDirection('DOWN')}>
              <Ionicons name="arrow-down" size={28} color="#fff" />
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
    backgroundColor: '#121212',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
  },
  header: {
    alignItems: 'center',
  },
  title: {
    color: '#00ffcc',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  score: {
    color: '#ffffff',
    fontSize: 16,
  },
  board: {
    backgroundColor: '#1e1e1e',
    position: 'relative',
    borderColor: '#333',
    borderWidth: 2,
    borderRadius: 8,
  },
  snakePart: {
    position: 'absolute',
    backgroundColor: '#00ffcc',
    borderRadius: 3,
  },
  food: {
    position: 'absolute',
    backgroundColor: '#ff3366',
    borderRadius: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#00ffcc',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: '#121212',
    fontWeight: 'bold',
    fontSize: 14,
  },
  controls: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlRow: {
    flexDirection: 'row',
    margin: 3,
  },
  controlBtn: {
    backgroundColor: '#333',
    padding: 12,
    margin: 3,
    borderRadius: 30,
  },
});
