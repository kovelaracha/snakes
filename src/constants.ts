/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track } from './types';

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 60;

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'CyberSynth AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'linear-gradient(135deg, #ff00ff, #00ffff)',
    color: '#ff00ff',
  },
  {
    id: '2',
    title: 'Digital Horizon',
    artist: 'GridRunner Gen',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'linear-gradient(135deg, #00ffff, #7000ff)',
    color: '#00ffff',
  },
  {
    id: '3',
    title: 'Circuit Breaker',
    artist: 'BitStreamer AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'linear-gradient(135deg, #00ff00, #ffff00)',
    color: '#00ff00',
  },
];
