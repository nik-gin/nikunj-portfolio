import React, { useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 backdrop-blur-md bg-background/85 border-b border-neutral-800/60 flex items-center justify-between">
      {/* Brand logo & wordmark */}
      <a href="#hero" className="flex items-center gap-3 group text-decoration-none">
        <div className="w-9 h-9 rounded-full border border-accent flex items-center justify-center relative shadow-[0_0_12px_rgba(126,172,129,0.35)] group-hover:scale-105 transition-transform">
          <Sparkles className="w-4 h-4 text-accent fill-accent/30 animate-pulse" />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-xl sm:text-2xl tracking-wider text-primary font-normal leading-none">
            NIKUNJ CHAPTE
          </span>
          <span className="font-mono text-[10px] tracking-widest text-muted uppercase">
            STUDENT ✦ BUILDER ✦ GLOVE FOUNDER
          </span>
        </div>
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-6 font-mono text-xs tracking-widest text-crt uppercase">
        <a href="#about" className="hover:text-accent transition-colors">
          About
        </a>
        <span className="text-muted/50">✧</span>
        <a href="#stack" className="hover:text-accent transition-colors">
          Tech Stack
        </a>
        <span className="text-muted/50">✧</span>
        <a href="#projects" className="hover:text-accentTwo transition-colors">
          Projects
        </a>
        <span className="text-muted/50">✧</span>
        <a href="#achievements" className="hover:text-accent transition-colors">
          Achievements
        </a>
        <span className="text-muted/50">✧</span>
        <a href="#contact" className="hover:text-accentThree transition-colors">
          Contact
        </a>
      </nav>

      {/* Quick CTA */}
      <div className="hidden sm:flex items-center gap-3">
        <a
          href="https://glove-sotre.in"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs px-3 py-1.5 rounded-full border border-accentTwo/60 text-accentTwo hover:bg-accentTwo hover:text-background transition-all"
        >
          GLOVE STORE ↗
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-primary p-1 hover:text-accent"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#141414] border-b border-neutral-800 p-6 flex flex-col gap-4 font-mono text-sm tracking-wider uppercase lg:hidden shadow-2xl">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-accent py-2 border-b border-neutral-900"
          >
            About
          </a>
          <a
            href="#stack"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-accent py-2 border-b border-neutral-900"
          >
            Tech Stack
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-accentTwo py-2 border-b border-neutral-900"
          >
            Projects
          </a>
          <a
            href="#achievements"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-accent py-2 border-b border-neutral-900"
          >
            Achievements
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-accentThree py-2 border-b border-neutral-900"
          >
            Contact
          </a>
          <a
            href="https://glove-sotre.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center py-2.5 rounded border border-accentTwo text-accentTwo font-bold mt-2"
          >
            GLOVE STORE ↗
          </a>
        </div>
      )}
    </header>
  );
};
