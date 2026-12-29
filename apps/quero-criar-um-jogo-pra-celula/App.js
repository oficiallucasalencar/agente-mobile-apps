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
          setScore(s => s + 1);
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
      <StatusBar style="auto" />
      <Text style={styles.title}>Snake Game</Text>
      <Text style={styles.score}>Score: {score}</Text>

      <View style={[styles.board, { width: boardSize.width, height: boardSize.height }]}>
        {snake.map((part, index) => {
          const pWidth = boardSize.width / GRID_SIZE;
          const pHeight = boardSize.height / GRID_SIZE;
          return (
            <View
              key={index}
              style={[
                styles.snakePart,
                {
                  left: part.x * pWidth,
                  top: part.y * pHeight,
                  width: pWidth,
                  height: pHeight,
                  backgroundColor: index === 0 ? '#4CAF50' : '#8BC34A'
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
              top: food.y * (boardSize.height / GRID_SIZE),
              width: boardSize.width / GRID_SIZE,
              height: boardSize.height / GRID_SIZE
            }
          ]}
        />
      </View>

      {!isPlaying && (
        <TouchableOpacity style={styles.button} onPress={resetGame}>
          <Text style={styles.buttonText}>{isGameOver ? 'Jogar Novamente' : 'Iniciar Jogo'}</Text>
        </TouchableOpacity>
      )}

      {isPlaying && (
        <View style={styles.controls}>
          <View style={styles.row}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'DOWN' && setDirection('UP')}>
              <Ionicons name="arrow-up" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'RIGHT' && setDirection('LEFT')}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'LEFT' && setDirection('RIGHT')}>
              <Ionicons name="arrow-forward" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.row}>
            <TouchableOpacity style={styles.controlBtn} onPress={() => direction !== 'UP' && setDirection('DOWN')}>
              <Ionicons name="arrow-down" size={24} color="#fff" />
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5
  },
  score: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 10
  },
  board: {
    backgroundColor: '#1e1e1e',
    borderWidth: 2,
    borderColor: '#333',
    position: 'relative',
    overflow: 'hidden'
  },
  snakePart: {
    position: 'absolute',
    borderRadius: 3
  },
  food: {
    position: 'absolute',
    backgroundColor: '#E91E63',
    borderRadius: 50
  },
  button: {
    marginTop: 15,
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  controls: {
    marginTop: 10,
    alignItems: 'center'
  },
  row: {
    flexDirection: 'row',
    margin: 2
  },
  controlBtn: {
    backgroundColor: '#333',
    padding: 12,
    margin: 4,
    borderRadius: 8
  },
  gameOverText: {
    color: '#ff5252',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
  }
});
