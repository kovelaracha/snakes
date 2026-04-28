/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';

const getRandomPoint = (exclude: Point[] = []): Point => {
  let newPoint: Point;
  do {
    newPoint = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (exclude.some(p => p.x === newPoint.x && p.y === newPoint.y));
  return newPoint;
};

export const useSnake = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
    food: getRandomPoint(),
    direction: 'UP',
    isGameOver: false,
    score: 0,
    highScore: 0,
    speed: INITIAL_SPEED,
  });

  const [isStarted, setIsStarted] = useState(false);
  const directionRef = useRef<Direction>('UP');
  const gameLoopRef = useRef<number | null>(null);

  const resetGame = useCallback(() => {
    directionRef.current = 'UP';
    setIsStarted(false);
    setGameState(prev => ({
      ...prev,
      snake: [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }],
      food: getRandomPoint(),
      direction: 'UP',
      isGameOver: false,
      score: 0,
      speed: INITIAL_SPEED,
    }));
  }, []);

  const moveSnake = useCallback(() => {
    setGameState(prev => {
      if (prev.isGameOver || !isStarted) return prev;

      const head = { ...prev.snake[0] };
      const direction = directionRef.current;

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Border collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        return { ...prev, isGameOver: true, highScore: Math.max(prev.score, prev.highScore) };
      }

      // Self collision
      if (prev.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        return { ...prev, isGameOver: true, highScore: Math.max(prev.score, prev.highScore) };
      }

      const newSnake = [head, ...prev.snake];
      
      // Food collision
      if (head.x === prev.food.x && head.y === prev.food.y) {
        const newScore = prev.score + 10;
        return {
          ...prev,
          snake: newSnake,
          food: getRandomPoint(newSnake),
          score: newScore,
          speed: Math.max(MIN_SPEED, INITIAL_SPEED - Math.floor(newScore / 50) * SPEED_INCREMENT),
        };
      }

      newSnake.pop();
      return { ...prev, snake: newSnake, direction };
    });
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isStarted && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        setIsStarted(true);
      }
      switch (e.key) {
        case 'ArrowUp': if (directionRef.current !== 'DOWN') directionRef.current = 'UP'; break;
        case 'ArrowDown': if (directionRef.current !== 'UP') directionRef.current = 'DOWN'; break;
        case 'ArrowLeft': if (directionRef.current !== 'RIGHT') directionRef.current = 'LEFT'; break;
        case 'ArrowRight': if (directionRef.current !== 'LEFT') directionRef.current = 'RIGHT'; break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isStarted]);

  useEffect(() => {
    if (!gameState.isGameOver && isStarted) {
      gameLoopRef.current = window.setInterval(moveSnake, gameState.speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameState.isGameOver, gameState.speed, isStarted]);

  return { gameState, resetGame, isStarted };
};
