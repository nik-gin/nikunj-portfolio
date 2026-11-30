import React, { useState, useEffect } from 'react';

export const Preloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [logText, setLogText] = useState('BOOTING KERNEL...');

  useEffect(() => {
    // Check if user already saw the intro in this session
    const visited = sessionStorage.getItem('nikunj_visited');
    if (visited) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const logs = [
      'BOOTING KERNEL...',
      'INITIALIZING CRT PHOSPHORS [GREEN/VIOLET/GOLD]...',
      'MOUNTING PROCEDURAL RAVINE CANYON SHADER...',
      'IMPORTING IBM PLEX MONO & INSTRUMENT SERIF...',
      'SYNCHRONIZING GLOVE INFRASTRUCTURE...',
      'SYSTEM READY ✦ NIKUNJ CHAPTE'
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 6) + 3;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          sessionStorage.setItem('nikunj_visited', '1');
          onComplete?.();
        }, 400);
      } else {
        setProgress(currentProgress);
        const logIndex = Math.min(
          logs.length - 1,
          Math.floor((currentProgress / 100) * logs.length)
        );
        setLogText(logs[logIndex]);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!visible) return null;

  // Build 40-character ASCII bar
  const totalChars = 36;
  const filledChars = Math.round((progress / 100) * totalChars);
  const emptyChars = totalChars - filledChars;
  const bar = '█'.repeat(filledChars) + '░'.repeat(emptyChars);

  return (
    <div className="fixed inset-0 z-[500] bg-[#181717] flex flex-col items-center justify-center p-6 text-center select-none font-mono">
      {/* 4-point star emblem */}
      <div className="w-14 h-14 rounded-full border border-accent/40 flex items-center justify-center mb-8 shadow-[0_0_24px_rgba(126,172,129,0.3)] animate-pulse">
        <svg className="w-7 h-7 text-accent fill-accent" viewBox="0 0 24 24">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      {/* Brand title */}
      <h1 className="font-serif text-4xl sm:text-5xl text-primary tracking-wider mb-2">
        NIKUNJ CHAPTE
      </h1>
      <span className="font-mono text-xs text-muted tracking-widest uppercase mb-8">
        EST. 2026 ✦ CRAFTING DIGITAL ARCHITECTURE
      </span>

      {/* ASCII Bar */}
      <div className="max-w-md w-full p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 shadow-2xl flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs text-crt">
          <span className="text-accent">{logText}</span>
          <span className="text-accent font-bold">{progress.toString().padStart(2, '0')}%</span>
        </div>

        <div className="text-accent tracking-tighter text-sm sm:text-base overflow-hidden whitespace-nowrap text-left font-mono">
          [{bar}]
        </div>

        <div className="flex items-center justify-between text-[10px] text-muted uppercase pt-1 border-t border-neutral-800/80">
          <span>PORTFOLIO_OS // REL_2026</span>
          <button
            onClick={() => {
              setVisible(false);
              sessionStorage.setItem('nikunj_visited', '1');
              onComplete?.();
            }}
            className="text-muted hover:text-white underline cursor-pointer"
          >
            [BYPASS ESC]
          </button>
        </div>
      </div>
    </div>
  );
};
