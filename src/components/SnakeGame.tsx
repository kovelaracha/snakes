/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw } from 'lucide-react';
import { useSnake } from '../hooks/useSnake';
import { GRID_SIZE } from '../constants';

export const SnakeGame: React.FC = () => {
  const { gameState, resetGame, isStarted } = useSnake();
  const { snake, food, isGameOver, score, highScore } = gameState;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] font-display text-sm tracking-widest uppercase mb-2">
        <div className="flex items-center gap-2">
          <span className="text-neon-cyan/60">Score:</span>
          <span className="text-neon-cyan neon-text-cyan font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy size={14} className="text-neon-pink/60" />
          <span className="text-neon-pink/60">High:</span>
          <span className="text-neon-pink neon-text-pink font-bold">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative p-1 bg-neon-cyan/20 rounded-sm neon-border">
        <div 
          className="grid bg-[#0a0a0a] relative overflow-hidden" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)',
          }}
        >
          {/* Grid lines */}
          <div className="absolute inset-0 grid-background pointer-events-none opacity-20" />
          
          {/* Food */}
          <motion.div
            layoutId="food"
            className="bg-neon-pink rounded-full neon-glow-pink"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
              margin: '15%',
            }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
          />

          {/* Snake */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${i}-${segment.x}-${segment.y}`}
              layout
              className={`rounded-sm ${i === 0 ? 'bg-neon-cyan z-10 neon-glow-cyan' : 'bg-neon-cyan/60'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                margin: '2%',
              }}
            />
          ))}

          {/* Start Overlay */}
          {!isStarted && !isGameOver && (
            <div className="absolute inset-0 bg-dark-obsidian/40 flex flex-col items-center justify-center z-40 backdrop-blur-[2px]">
              <motion.div 
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-neon-cyan font-display text-lg tracking-[0.3em]"
              >
                PRESS ANY ARROW KEY
              </motion.div>
            </div>
          )}

          {/* Game Over Overlay */}
          <AnimatePresence>
            {isGameOver && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-dark-obsidian/90 flex flex-col items-center justify-center z-50 backdrop-blur-sm"
              >
                <h2 className="font-display text-4xl text-neon-pink neon-text-pink mb-2">GAME OVER</h2>
                <p className="text-neon-cyan/60 mb-6 font-mono text-xs uppercase tracking-[0.2em]">System Failure Detected</p>
                <button
                  onClick={resetGame}
                  className="flex items-center gap-2 px-6 py-3 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-dark-obsidian transition-all font-display text-sm tracking-widest"
                >
                  <RefreshCw size={18} />
                  REBOOT ENGINE
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
        <span>[Arrow Keys] to Navigate</span>
        <span>|</span>
        <span>[R] to Reset</span>
      </div>
    </div>
  );
};
