/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { DUMMY_TRACKS } from '../constants';
import { Track } from '../types';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  return (
    <div className="w-full max-w-[400px] bg-[#111] p-4 border border-white/10 rounded-sm relative overflow-hidden">
      {/* Visualizer bits */}
      <div className="absolute top-0 right-0 flex gap-0.5 p-4 opacity-30">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [4, 12, 4, 8, 4] : 4 }}
            transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
            className="w-1 bg-neon-cyan"
          />
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div 
          className="w-16 h-16 shrink-0 rounded-sm border border-white/10 flex items-center justify-center overflow-hidden" 
          style={{ background: currentTrack.cover }}
        >
          {!isPlaying && <div className="absolute inset-0 bg-black/40" />}
          <Music size={24} className="text-white/40" />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-display text-xs text-neon-cyan tracking-wider truncate mb-0.5">{currentTrack.title}</h3>
          <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-neon-cyan neon-glow-cyan" 
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={skipBackward} className="text-white/60 hover:text-neon-cyan transition-colors">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-neon-cyan/10 border border-neon-cyan flex items-center justify-center text-neon-cyan hover:bg-neon-cyan hover:text-dark-obsidian transition-all shadow-[0_0_10px_rgba(0,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={skipForward} className="text-white/60 hover:text-neon-cyan transition-colors">
            <SkipForward size={20} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-white/40">
          <Volume2 size={16} />
          <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
             <div className="w-1/2 h-full bg-white/40" />
          </div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
    </div>
  );
};
