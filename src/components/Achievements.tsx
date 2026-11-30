import React from 'react';
import { ContentBox } from './ContentBox';
import { Medal, Award, GraduationCap, ShieldCheck } from 'lucide-react';

interface Achievement {
  title: string;
  category: string;
  timeframe: string;
  award: string;
  description: string;
  icon: React.ReactNode;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Regional Science & Maths Olympiad Gold',
    category: 'ACADEMIC COMPETITIONS',
    timeframe: '2–3 Consecutive Years',
    award: 'Gold Regional Winner',
    description: 'Secured the Regional Gold Medal consecutively across 2 to 3 years in competitive Science and Mathematics Olympiad examinations, demonstrating advanced problem-solving, quantitative reasoning, and scientific analysis.',
    icon: <Medal className="w-6 h-6 text-accentThree" />
  },
  {
    title: 'Karate District Championship',
    category: 'MARTIAL ARTS & DISCIPLINE',
    timeframe: 'District Level',
    award: 'Bronze Medalist (Brown 2 Belt)',
    description: 'Earned the District Level Bronze Medal in competitive Karate sparring & kata. Advanced through years of rigorous martial discipline and physical training to achieve the Brown 2 belt rank.',
    icon: <Award className="w-6 h-6 text-accent" />
  },
  {
    title: 'Bachelor of Technology (B.Tech)',
    category: 'HIGHER EDUCATION',
    timeframe: '1st Year Undergraduate • 2025–Present',
    award: 'Engineering Candidate',
    description: 'Currently pursuing 1st year B.Tech, building a rock-solid foundation in computational mathematics, algorithmic logic, computer systems, and full-stack software development.',
    icon: <GraduationCap className="w-6 h-6 text-accentTwo" />
  }
];

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <ContentBox
          title="HONORS & MERITS"
          eyebrow="DISTINCTIONS & AWARDS"
          description="Recognitions in competitive STEM Olympiads, martial arts championships, and academic rigor."
          variant="yellow"
          icon={<ShieldCheck className="w-4 h-4 text-accentThree" />}
        />
        <div className="font-mono text-xs text-muted uppercase tracking-widest text-right hidden md:block">
          <span>03 MAJOR RECOGNITIONS</span>
          <br />
          <span className="text-accentThree">VERIFIED HONORS</span>
        </div>
      </div>

      {/* Achievements Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((item, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/40 hover:border-accentThree/60 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-[0_0_30px_rgba(218,212,94,0.12)]"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-neutral-800/80 border border-neutral-700/60">
                  {item.icon}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-accentThree border border-accentThree/30 px-2 py-0.5 rounded">
                  {item.award}
                </span>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-wider text-muted block mb-1">
                {item.category} • {item.timeframe}
              </span>
              <h3 className="text-2xl font-serif text-primary mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="font-mono text-xs text-crt leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[11px] text-muted">
              <span>VERIFIED RECORD</span>
              <span className="text-accentThree">✦ AUTHENTIC</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
