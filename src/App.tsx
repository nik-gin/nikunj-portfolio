import React from 'react';
import { Preloader } from './components/Preloader';
import { RavineBackground } from './components/RavineBackground';
import { SideTerminals } from './components/SideTerminals';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SectionIndicator } from './components/SectionIndicator';

export function App() {
  return (
    <div className="relative min-h-screen bg-background text-primary selection:bg-highlight/30 selection:text-white">
      {/* Retro CRT ASCII Preloader */}
      <Preloader />

      {/* Fixed Ambient 3D Terrain Canyon Background */}
      <RavineBackground />

      {/* Side Terminal Monospace Streams */}
      <SideTerminals />

      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Right-edge Scroll Section Indicator */}
      <SectionIndicator />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
