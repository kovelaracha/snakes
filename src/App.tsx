/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-obsidian flex flex-col items-center justify-center p-4 relative font-sans">
      {/* Background Grid Decorative Layer */}
      <div className="fixed inset-0 grid-background opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-radial-at-center from-transparent via-dark-obsidian to-dark-obsidian pointer-events-none" />

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-24">
        
        {/* Left Section: Info & Player */}
        <section className="flex flex-col gap-8 w-full max-w-[400px]">
          <header className="space-y-2">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-3 text-neon-cyan"
            >
              <div className="p-2 border border-neon-cyan/30 rounded-sm bg-neon-cyan/5">
                <Radio size={24} />
              </div>
              <div>
                <h1 className="font-display text-2xl tracking-tighter neon-text-cyan">NEON RHYTHM</h1>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-50">Pulse Frequency: 120Hz</p>
              </div>
            </motion.div>
            
            <motion.p 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-white/40 font-mono text-[11px] leading-relaxed uppercase tracking-wider"
            >
              Welcome to the digital grid. Feed the serpent, maintain the rhythm, and synchronize with the bitstream. System integrity: 98.4%.
            </motion.p>
          </header>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <MusicPlayer />
          </motion.div>

          {/* Quick Stats/Decorative Section */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-4 border border-white/5 bg-white/2 space-y-1">
              <span className="block font-mono text-[8px] text-white/30 uppercase tracking-[0.2em]">Engine Status</span>
              <span className="block font-display text-xs text-neon-green tracking-widest uppercase">Operational</span>
            </div>
            <div className="p-4 border border-white/5 bg-white/2 space-y-1">
              <span className="block font-mono text-[8px] text-white/30 uppercase tracking-[0.2em]">Sync Rate</span>
              <span className="block font-display text-xs text-neon-pink tracking-widest uppercase">Optimal</span>
            </div>
          </motion.div>
        </section>

        {/* Center Section: Snake Game */}
        <section className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <SnakeGame />
          </motion.div>
        </section>

        {/* Decorative Vertical Text (Desktop Only) */}
        <aside className="hidden xl:flex flex-col items-center justify-center p-4">
          <div className="writing-vertical-rl rotate-180 font-mono text-[10px] text-white/20 uppercase tracking-[1em]">
            Digital Protocol v.4.2.0 // Neural Link Active
          </div>
        </aside>
      </main>

      {/* Footer Branding */}
      <footer className="mt-12 lg:mt-0 lg:fixed lg:bottom-8 lg:right-8 text-white/20 font-mono text-[9px] uppercase tracking-[0.3em]">
        Design by Antigravity // 2026 Grid Systems
      </footer>
    </div>
  );
}
