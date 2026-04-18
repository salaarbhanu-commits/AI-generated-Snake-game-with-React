/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, Cpu, Database } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan flex flex-col font-mono relative overflow-hidden">
      {/* GLITCH OVERLAYS */}
      <div className="noise" />
      <div className="scanline" />
      
      {/* BACKGROUND DECO */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#00ffff11 1px, transparent 1px), linear-gradient(90deg, #00ffff11 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      {/* HEADER */}
      <header className="relative z-10 border-b-2 border-cyan bg-black p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 tear-effect">
          <div className="w-12 h-12 bg-magenta flex items-center justify-center border-2 border-white shadow-[0_0_10px_#ff00ff]">
            <Cpu className="text-black" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-pixel text-white glitch-text">SYSTEM.SNAKE_v0.9</h1>
            <p className="text-[10px] text-magenta font-mono uppercase tracking-[0.4em] animate-pulse">STATUS: CORRUPTED_CORE_LOADED</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="px-4 py-1 border border-cyan text-[10px] font-pixel flex items-center gap-2 bg-cyan/10">
            <span className="w-2 h-2 bg-magenta animate-ping" />
            NET_READY
          </div>
          <div className="px-4 py-1 border border-magenta text-[10px] font-pixel text-magenta bg-magenta/10">
            SEC_FAIL
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex-1 grid lg:grid-cols-[1fr_350px] gap-8 p-6 max-w-7xl mx-auto w-full">
        
        {/* GAME SECTOR */}
        <section className="flex flex-col items-center justify-center p-4 border-2 border-cyan/30 bg-black/40 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 p-2 text-[8px] text-cyan/20 font-pixel">
            [NODE_ID: 0x8F2A] [TYPE: ARCADE_CORE]
          </div>
          <div className="absolute bottom-0 right-0 p-2 text-[8px] text-cyan/20 font-pixel">
            [MEM_USE: 4.2GB] [TEMP: 88C]
          </div>
          <SnakeGame />
        </section>

        {/* HUD SECTOR */}
        <aside className="flex flex-col gap-6">
          <div className="p-4 border-2 border-magenta bg-black relative">
            <div className="flex items-center gap-2 mb-4 text-magenta font-pixel text-[10px]">
              <Database size={12} />
              <span>MEDIA_EXTRACTOR</span>
            </div>
            <MusicPlayer />
          </div>

          <div className="p-4 border border-cyan/30 bg-black/80 font-mono text-[10px] flex flex-col gap-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-cyan/5 pointer-events-none" />
            <div className="flex items-center gap-2 text-white border-b border-cyan/30 pb-2 mb-2">
              <Terminal size={12} />
              <span className="font-pixel text-[8px]">TERMINAL_LOG</span>
            </div>
            <div className="space-y-1 opacity-60">
              <p>{">"} INITIALIZING SNAKE_PROTOCOL...</p>
              <p>{">"} WARNING: HEURISTIC DATA LEAK DETECTED</p>
              <p className="text-magenta">{">"} CRITICAL: SYNTH_DRIVE BUFFER OVERFLOW</p>
              <p>{">"} SYNCING NEURAL_AUDIO_SAMPLES...</p>
              <p className="text-white animate-pulse">{">"} __LISTENING_FOR_INPUT</p>
            </div>
          </div>
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t-2 border-cyan bg-black p-4 flex justify-between items-center font-pixel text-[8px] text-cyan/50">
        <div className="flex gap-4">
          <span>UPLINK: ACTIVE</span>
          <span className="text-magenta">ENTROPY: 0.992</span>
        </div>
        <div className="glitch-text text-white">
          UNAUTHORIZED ACCESS DETECTED :: PROCEED WITH CAUTION
        </div>
      </footer>
    </div>
  );
}
