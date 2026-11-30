import React from 'react';
import { Button } from './Button';

// Exact 4-Point Star in Elongated O SVG Emblem from tailord.design (gA)
export const TailordEmblem: React.FC<{ size?: number; className?: string; color?: string }> = ({
  size = 64,
  className = '',
  color = 'var(--color-accent)'
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 57.79 76.59"
    width={size}
    height={(size * 76.59) / 57.79}
    fill={color}
    className={className}
    style={{ filter: `drop-shadow(0 0 16px ${color}66)` }}
  >
    <g id="Layer_8" data-name="Layer 8">
      {/* Outer elongated oval O */}
      <path d="M0,37.8c0-11.4,2.74-20.55,8.22-27.45C13.7,3.45,20.54,0,28.74,0s15.18,3.41,20.73,10.24c5.55,6.83,8.32,16.14,8.32,27.94s-2.66,20.7-7.97,27.78c-5.31,7.08-12.3,10.62-20.97,10.62s-15.35-3.54-20.75-10.62C2.7,58.88,0,49.5,0,37.8ZM8.97,38.19c0,11.87,1.7,20.79,5.11,26.75,3.41,5.96,8.52,8.93,15.33,8.93,5.98,0,10.7-2.98,14.17-8.93,3.47-5.96,5.21-14.83,5.21-26.64s-1.71-20.27-5.13-26.39c-3.42-6.12-8.38-9.18-14.88-9.18s-11.3,2.99-14.7,8.96c-3.41,5.97-5.11,14.81-5.11,26.5Z" />
      {/* Inner 4-point spark/star */}
      <path d="M38.24,37.1c-5.16,0-9.34-6.24-9.34-13.93,0,7.7-4.18,13.93-9.34,13.93,5.16,0,9.34,6.24,9.34,13.93,0-7.7,4.18-13.93,9.34-13.93Z" />
    </g>
  </svg>
);

export const Hero: React.FC = () => {
  return (
    <>
      {/* Scene 0: Overview / Hero matching bO in tailord.design */}
      <section
        id="hero"
        className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-12 select-none"
      >
        {/* Fixed subtle radial background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-accent/8 rounded-full blur-[140px] pointer-events-none" />

        {/* Central Iconic Emblem */}
        <div className="mb-6 animate-pulse" style={{ animationDuration: '4s' }}>
          <TailordEmblem size={110} color="var(--color-accent)" />
        </div>

        {/* Title: NIKUNJ CHAPTE in Instrument Serif */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-primary tracking-tight uppercase leading-none mb-6 crt-heading-glow max-w-4xl mx-auto">
          NIKUNJ CHAPTE
        </h1>

        {/* Tailor'd Nav List matching exact layout */}
        <ul
          className="justify-center flex flex-wrap items-center gap-4 sm:gap-8 font-mono text-xs sm:text-sm uppercase tracking-widest mb-10"
          style={{ color: 'var(--color-crt)' }}
        >
          <li>
            <a href="#about" className="hover:text-accent transition-colors">
              about
            </a>
          </li>
          <li className="text-muted/60">✧</li>
          <li>
            <a href="#stack" className="hover:text-accent transition-colors">
              tech stack
            </a>
          </li>
          <li className="text-muted/60">✧</li>
          <li>
            <a href="#projects" className="hover:text-accentTwo transition-colors">
              projects
            </a>
          </li>
          <li className="text-muted/60">✧</li>
          <li>
            <a href="#achievements" className="hover:text-accentThree transition-colors">
              honors
            </a>
          </li>
          <li className="text-muted/60">✧</li>
          <li>
            <a href="#contact" className="hover:text-accentThree transition-colors">
              contact
            </a>
          </li>
        </ul>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button href="#projects" variant="purple">
            VIEW WORK
          </Button>
          <Button href="#contact" variant="yellow">
            SUMMON ME
          </Button>
        </div>

        {/* Authentic Tailord Chevron scroll link to #intro */}
        <a
          href="#intro"
          aria-label="Scroll to intro"
          className="cursor-pointer inline-flex flex-col items-center text-accent animate-blinking hover:translate-y-1 transition-transform mt-4"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </section>

      {/* Scene 1: Intro Section matching SO in tailord.design */}
      <section id="intro" className="py-24 px-4 text-center max-w-3xl mx-auto">
        <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-primary leading-relaxed">
          Nikunj Chapte is a software developer & founder
          <br />
          Crafting bespoke digital experiences, high-performance web systems, and custom software architecture.
          <br />
          <span className="font-mono text-xs sm:text-sm text-muted tracking-widest uppercase block mt-4">
            ✦ Est. 2026 ✦ Pune, India ✦
          </span>
        </p>
      </section>
    </>
  );
};
