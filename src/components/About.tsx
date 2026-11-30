import React from 'react';
import { ContentBox } from './ContentBox';
import { Disc3, Trophy, Flame, Code2, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Signature Content Box */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <ContentBox
            title="ABOUT ME"
            eyebrow="ORIGIN & PURSUITS"
            description="Engineering student by day, relentless builder by night. Driven by a deep obsession with systems architecture, high-energy sports, culture-defining music, and entrepreneurial ventures."
            variant="green"
            icon={<Code2 className="w-4 h-4 text-accent" />}
          />

          {/* Quick status card */}
          <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/40 backdrop-blur-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                CURRENT STATUS • 2026
              </span>
            </div>
            <p className="font-serif text-xl text-primary leading-snug">
              1st Year B.Tech Engineering student exploring the frontiers of low-level code,
              modern web systems, and consumer fashion technology.
            </p>
          </div>
        </div>

        {/* Right Column: Detailed Narrative & Passions */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Main Manifesto */}
          <div className="border-l-2 border-accent/40 pl-6 py-2">
            <h3 className="text-3xl sm:text-4xl font-serif text-primary mb-4 leading-tight">
              "Building things from scratch is not just a skill—it's how I express creativity."
            </h3>
            <p className="font-mono text-sm leading-relaxed text-crt">
              Whether architecting a custom experimental operating system kernel (Gram OS),
              formulating AI tokenizers, or engineering production-grade e-commerce infrastructure for{' '}
              <a
                href="https://glove-sotre.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accentTwo underline hover:text-white"
              >
                Glove
              </a>
              , I thrive on bringing ambitious ideas into reality.
            </p>
          </div>

          {/* Core Pillars: Football, Music, Entrepreneurship */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Football Card */}
            <div className="p-5 rounded-xl border border-neutral-800/80 bg-neutral-900/30 hover:border-accent/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-5 h-5 text-accent" />
                <span className="font-serif text-2xl text-primary">Football</span>
              </div>
              <p className="font-mono text-xs text-crt leading-relaxed">
                Avid player and tactical student of the game. Football fuels my discipline,
                split-second decision making, and team synchronization.
              </p>
            </div>

            {/* Entrepreneurship & Glove Card */}
            <div className="p-5 rounded-xl border border-neutral-800/80 bg-neutral-900/30 hover:border-accentTwo/40 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Flame className="w-5 h-5 text-accentTwo" />
                <span className="font-serif text-2xl text-accentTwo">Glove Clothing</span>
              </div>
              <p className="font-mono text-xs text-crt leading-relaxed">
                Founder & creator of <span className="text-white font-medium">Glove</span>,
                an emerging apparel brand blending aesthetic streetwear, premium materials, and digital culture.
              </p>
              <a
                href="https://glove-sotre.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-accentTwo hover:underline mt-2"
              >
                <Globe className="w-3 h-3" /> Visit glove-sotre.in ↗
              </a>
            </div>

            {/* Music Inspiration Card (Full width on sm) */}
            <div className="sm:col-span-2 p-5 rounded-xl border border-neutral-800/80 bg-neutral-900/30 hover:border-accentThree/40 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Disc3 className="w-5 h-5 text-accentThree animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="font-serif text-2xl text-primary">Soundtrack & Heavy Rotation</span>
                </div>
                <span className="font-mono text-[10px] text-accentThree uppercase tracking-wider">
                  SONIC IDENTITY
                </span>
              </div>
              <p className="font-mono text-xs text-crt mb-4">
                Music defines the energy behind my late-night coding sprints. Key influences:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                <div className="p-2.5 rounded bg-neutral-800/50 border border-neutral-700/50 text-center">
                  <span className="text-white block font-serif text-base">Kendrick Lamar</span>
                  <span className="text-[10px] text-muted">Lyrical Genius</span>
                </div>
                <div className="p-2.5 rounded bg-neutral-800/50 border border-neutral-700/50 text-center">
                  <span className="text-white block font-serif text-base">Kanye West</span>
                  <span className="text-[10px] text-muted">Sonic Visionary</span>
                </div>
                <div className="p-2.5 rounded bg-neutral-800/50 border border-neutral-700/50 text-center">
                  <span className="text-white block font-serif text-base">Don Toliver</span>
                  <span className="text-[10px] text-muted">Atmospheric Vibes</span>
                </div>
                <div className="p-2.5 rounded bg-neutral-800/50 border border-neutral-700/50 text-center">
                  <span className="text-white block font-serif text-base">Tame Impala</span>
                  <span className="text-[10px] text-muted">Psych Production</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
