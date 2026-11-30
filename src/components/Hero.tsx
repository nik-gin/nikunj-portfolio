import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[96vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-16 overflow-hidden"
    >
      {/* Background radial phosphor glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-accent/6 rounded-full blur-[150px] pointer-events-none" />

      {/* Top 4-Point Star Monogram Emblem */}
      <div className="mb-6 relative group">
        <div className="w-16 h-16 rounded-full border border-accent/40 flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(126,172,129,0.25)] group-hover:scale-110 transition-transform">
          <svg className="w-8 h-8 text-accent fill-accent animate-pulse" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted block mt-3">
          ✦ EST. 2026 ✦ PUNE / INDIA
        </span>
      </div>

      {/* Arched SVG Wordmark for NIKUNJ CHAPTE */}
      <div className="w-full max-w-4xl mx-auto px-2 relative">
        <svg
          viewBox="0 0 900 180"
          className="w-full h-auto max-h-[160px] sm:max-h-[220px] select-none filter drop-shadow-[0_0_24px_rgba(255,253,219,0.3)]"
          aria-label="NIKUNJ CHAPTE"
        >
          {/* Subtle curved arc path */}
          <path
            id="arch-curve"
            d="M 50,155 Q 450,45 850,155"
            fill="transparent"
          />
          <text className="font-serif fill-primary text-[72px] sm:text-[84px] tracking-widest uppercase">
            <textPath
              href="#arch-curve"
              startOffset="50%"
              textAnchor="middle"
              className="crt-heading-glow"
            >
              NIKUNJ CHAPTE
            </textPath>
          </text>
        </svg>
      </div>

      {/* Narrative Subtitle matching Tailor'd design rhythm */}
      <p className="font-serif italic text-2xl sm:text-3xl text-crt max-w-2xl mx-auto mt-4 leading-relaxed">
        1st Year B.Tech Student, Software Developer & Founder of{' '}
        <a
          href="https://glove-sotre.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accentTwo not-italic font-normal underline decoration-accentTwo/60 underline-offset-4 hover:text-white transition-colors"
        >
          Glove
        </a>
        .
      </p>

      <p className="font-mono text-xs sm:text-sm text-muted uppercase tracking-widest max-w-xl mx-auto mt-3">
        CRAFTING BESPOKE DIGITAL SYSTEMS, EXPERIMENTAL AI ENGINES & STREETWEAR ARCHITECTURE
      </p>

      {/* Action Buttons with signature Tailor'd double borders and concentric rings */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-10">
        <Button href="#projects" variant="purple">
          VIEW WORK
        </Button>
        <Button href="#contact" variant="yellow">
          SUMMON ME
        </Button>
      </div>

      {/* Authentic Tailor'd Rotated Triple Chevron Scroll Indicator */}
      <a
        href="#about"
        className="mt-16 inline-flex flex-col items-center gap-2 group cursor-pointer"
        aria-label="Scroll down to About"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted group-hover:text-accent transition-colors">
          SCROLL TO EXPLORE
        </span>
        <div className="flex flex-col items-center -space-y-1 text-accent animate-blinking group-hover:translate-y-1 transition-transform">
          <svg className="w-5 h-5 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9" />
          </svg>
          <svg className="w-5 h-5 fill-none stroke-current stroke-[2.5] opacity-70" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9" />
          </svg>
          <svg className="w-5 h-5 fill-none stroke-current stroke-[2.5] opacity-40" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </a>
    </section>
  );
};
