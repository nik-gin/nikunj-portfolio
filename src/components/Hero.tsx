import React from 'react';
import { Button } from './Button';
import { ChevronsDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-16 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Monogram Emblem */}
      <div className="mb-6 relative">
        <div className="w-16 h-16 rounded-full border border-accent/40 flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(126,172,129,0.2)]">
          <svg className="w-8 h-8 text-accent fill-accent" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted block mt-3">
          ✦ EST. 2026 ✦ PUNE / INDIA
        </span>
      </div>

      {/* Main Display Typography */}
      <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-primary tracking-tight leading-[0.95] max-w-5xl mx-auto crt-heading-glow">
        NIKUNJ CHAPTE
      </h1>

      {/* Narrative Subtitle */}
      <p className="font-serif italic text-2xl sm:text-3xl text-crt max-w-2xl mx-auto mt-6 leading-relaxed">
        1st Year B.Tech Student, Software Developer & Founder of{' '}
        <span className="text-accentTwo not-italic font-normal underline decoration-accentTwo/50 underline-offset-4">
          Glove
        </span>
        .
      </p>

      <p className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest max-w-xl mx-auto mt-3">
        CRAFTING BESPOKE DIGITAL SYSTEMS, EXPERIMENTAL AI ENGINES & STREETWEAR ARCHITECTURE
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-10">
        <Button href="#projects" variant="purple">
          VIEW WORK
        </Button>
        <Button href="#contact" variant="yellow">
          SUMMON ME
        </Button>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="mt-14 inline-flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-muted hover:text-accent transition-colors"
      >
        <span>SCROLL DOWN</span>
        <ChevronsDown className="w-4 h-4 animate-bounce text-accent" />
      </a>
    </section>
  );
};
