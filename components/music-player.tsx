'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, Pause } from 'lucide-react';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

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

  return (
    <div className="max-w-6xl mx-auto px-4 -mt-8 mb-20">
      <div className="pixel-card max-w-xs mx-auto overflow-hidden">
        {/* Album Cover */}
        <div className="relative h-40 w-full border-b-3 border-border">
          {/* GIF Cover - pakai <img> biar animasi */}
          <img
            src="/audio/rough-day-cover.gif"
            alt="Rough Day cover"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 scanlines opacity-20" />
          
          {/* Play button overlay di tengah cover */}
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all group"
          >
            <div className="pixel-border-sm bg-card p-3 group-hover:shadow-pixel-sm transition-all">
              {isPlaying ? (
                <Pause className="h-6 w-6 text-foreground" />
              ) : (
                <Play className="h-6 w-6 text-foreground" />
              )}
            </div>
          </button>
        </div>

        {/* Song Info */}
        <div className="p-3">
          <p className="font-pixel text-[10px] text-foreground text-center mb-1">
            ROUGH DAY
          </p>
          <p className="font-retro text-lg text-muted-foreground text-center mb-2">
            RJ PASIN
          </p>
          
          {/* Mini Player Bar */}
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="pixel-btn bg-primary text-primary-foreground p-1.5 flex items-center justify-center"
            >
              {isPlaying ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
            </button>
            
            {/* Progress bar */}
            <div className="flex-1 h-2 pixel-border-sm bg-background overflow-hidden">
              <div className={`h-full bg-primary transition-all ${isPlaying ? 'animate-pulse w-3/4' : 'w-0'}`} />
            </div>
          </div>
          
          <p className="font-pixel text-[6px] text-muted-foreground text-center mt-2">
            {isPlaying ? 'NOW PLAYING...' : 'CLICK TO PLAY'}
          </p>
        </div>

        <audio ref={audioRef} src="/audio/rough-day.mp3" loop />
      </div>
    </div>
  );
}