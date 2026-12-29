import React, { useState, useEffect, useRef } from 'react';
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
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    }
    lockOrientation();
    
    // Definir tamanho do tabuleiro baseado na altura da tela em landscape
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

        // Atravessar paredes
        if (head.x < 0) head.x = GRID_SIZE - 1;
        if (head.x >= GRID_SIZE) head.x = 0;
        if (head.y < 0) head.y = GRID_SIZE - 1;
        if (head.y >= GRID_SIZE) head.y = 0;

        // Morte por morder o próprio corpo
        const selfCollision = prevSnake.slice(1).some(part => part.x === head.x && part.y === head.y);
        if (selfCollision) {
          setIsGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        let newSnake = [head, ...prevSnake];

        // Comer comida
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
  }, [direction, isPlaying, isGameOver, food]);

  const changeDirection = (newDir) => {
    if (
      (direction === 'UP' && newDir === 'DOWN') ||
      (direction === 'DOWN' && newDir === 'UP') ||
      (direction === 'LEFT' && newDir === 'RIGHT') ||
      (direction === 'RIGHT' && newDir === 'LEFT')
    ) {
      return;
    }
    setDirection(newDir);
  };

  const cellSize = boardSize.width / GRID_SIZE;

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Painel Esquerdo: Placar e Menu/Controles principais */}
      <View style={styles.leftPanel}>
        <Text style={styles.title}>SNAKE</Text>
        <Text style={styles.scoreText}>Pontos: {score}</Text>

        {!isPlaying && (
          <TouchableOpacity style={styles.startButton} onPress={resetGame}>
            <Text style={styles.startText}>{isGameOver ? 'JOGAR DE NOVO' : 'INICIAR'}</Text>
          </TouchableOpacity>
        )}

        {isGameOver && (
          <Text style={styles.gameOverText}>GAME OVER</Text>
        )}
      </View>

      {/* Centro: O Tabuleiro do Jogo */}
      <View style={[styles.board, { width: boardSize.width, height: boardSize.height }]}>
        {snake.map((part, index) => (
          <View
            key={index}
            style={{
              position: 'absolute',
              left: part.x * cellSize,
              top: part.y * cellSize,
              width: cellSize - 1,
              height: cellSize - 1,
              backgroundColor: index === 0 ? '#4CAF50' : '#8BC34A',
              borderRadius: 3,
            }}
          />
        ))}

        <View
          style={{
            position: 'absolute',
            left: food.x * cellSize,
            top: food.y * cellSize,
            width: cellSize - 1,
            height: cellSize - 1,
            backgroundColor: '#FF5252',
            borderRadius: cellSize / 2,
          }}
        />
      </View>

      {/* Painel Direito: Controles com setas direcionais otimizados para celular */}
      <View style={styles.rightPanel}>
        <View style={styles.controlRow}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => changeDirection('UP')}>
            <Ionicons name="chevron-up" size={28} color="#FFF" />
          </TouchableOpacity>
        </View>
        <View style={styles.controlRowMiddle}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => changeDirection('LEFT')}>
            <Ionicons name="chevron-back" size={28} color="#FFF" />
          </TouchableOpacity>
          <View style={{ width: 50 }} />
          <TouchableOpacity style={styles.controlBtn} onPress={() => changeDirection('RIGHT')}>
            <Ionicons name="chevron-forward" size={28} color="#FFF" />
          </TouchableOpacity>
        </View>
        <View style={styles.controlRow}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => changeDirection('DOWN')}>
            <Ionicons name="chevron-down" size={28} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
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
    paddingHorizontal: 10,
  },
  leftPanel: {
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 18,
    color: '#AAA',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  startText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  gameOverText: {
    color: '#FF5252',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 15,
  },
  board: {
    backgroundColor: '#1E1E1E',
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#333',
  },
  rightPanel: {
    width: '30%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  controlRowMiddle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  controlBtn: {
    width: 55,
    height: 55,
    backgroundColor: '#333',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
});
