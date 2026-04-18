import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'CRYPTO_DREAM.EXE',
    artist: 'MECHA_MIND',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/400/400?grayscale',
  },
  {
    id: '2',
    title: 'PULSE_CORRUPT.VNT',
    artist: 'VOID_SENDER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/400/400?grayscale',
  },
  {
    id: '3',
    title: 'SYNTH_GHOST.DMG',
    artist: 'SPECTER_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/400/400?grayscale',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime, duration } = audioRef.current;
      if (duration) setProgress((currentTime / duration) * 100);
    }
  };

  return (
    <div className="w-full max-w-[320px] bg-black glitch-border p-4 font-mono">
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={handleNext} />
      
      <div className="flex flex-col gap-4">
        <div className="relative aspect-square bg-gray-900 border-2 border-magenta overflow-hidden tear-effect">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover filter contrast-150 grayscale-0 mix-blend-screen"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-cyan/10 pointer-events-none" />
          {isPlaying && (
            <div className="absolute top-2 right-2 px-2 bg-magenta text-black text-[8px] font-pixel animate-pulse">
              STRM_ACTIVE
            </div>
          )}
        </div>

        <div>
          <h3 className="text-cyan font-pixel text-[10px] truncate glitch-text">{currentTrack.title}</h3>
          <p className="text-magenta text-[8px] font-pixel mt-1 opacity-70">{currentTrack.artist}</p>
        </div>

        <div className="w-full bg-cyan/20 h-4 relative border border-cyan flex items-center mb-2 overflow-hidden">
          <motion.div 
            className="h-full bg-magenta"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
          <span className="absolute inset-0 text-[8px] text-white flex items-center justify-center pointer-events-none mix-blend-difference font-pixel">
            SIGNAL_LOAD: {Math.floor(progress)}%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button onClick={handlePrev} className="bg-cyan/10 border border-cyan text-cyan hover:bg-cyan hover:text-black py-2 flex justify-center transition-all">
            <SkipBack size={16} />
          </button>
          
          <button onClick={togglePlay} className="bg-magenta border border-magenta text-white py-2 flex justify-center hover:bg-cyan hover:border-cyan hover:text-black transition-all">
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>

          <button onClick={handleNext} className="bg-cyan/10 border border-cyan text-cyan hover:bg-cyan hover:text-black py-2 flex justify-center transition-all">
            <SkipForward size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 border-t border-cyan/30 pt-4 opacity-50">
          <Volume2 size={12} />
          <div className="flex-1 h-1 bg-cyan/20">
            <div className="w-1/2 h-full bg-cyan" />
          </div>
          <span className="text-[8px] font-pixel text-magenta">VOL.100</span>
        </div>
      </div>
    </div>
  );
};
