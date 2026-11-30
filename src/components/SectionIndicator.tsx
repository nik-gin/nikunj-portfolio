import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'hero', name: 'Overview', num: '01' },
  { id: 'about', name: 'About', num: '02' },
  { id: 'stack', name: 'Tech Stack', num: '03' },
  { id: 'projects', name: 'Projects', num: '04' },
  { id: 'achievements', name: 'Honors', num: '05' },
  { id: 'contact', name: 'Summon', num: '06' }
];

export const SectionIndicator: React.FC = () => {
  const [activeId, setActiveId] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);

      // Check which section is in view
      const scrollPosition = window.scrollY + 250;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  return (
    <div className="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center gap-3 pointer-events-auto">
      {/* Active label pill */}
      <div className="bg-[#141414]/90 backdrop-blur-md border border-neutral-800 rounded-full px-3 py-1 font-mono text-[10px] tracking-wider text-crt uppercase shadow-lg flex items-center gap-2">
        <span className="text-accent">{activeSection.num}</span>
        <span>{activeSection.name}</span>
        <span className="text-muted/60">•</span>
        <span className="text-muted">{Math.round(scrollProgress)}%</span>
      </div>

      {/* Progress track */}
      <div className="w-1 h-32 bg-neutral-800 rounded-full relative overflow-hidden">
        <div
          className="w-full bg-accent transition-all duration-150 rounded-full shadow-[0_0_8px_#7eac81]"
          style={{ height: `${Math.max(5, scrollProgress)}%` }}
        />
      </div>
    </div>
  );
};
