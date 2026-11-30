import React from 'react';
import { ContentBox } from './ContentBox';
import { Terminal, Cpu, Braces, Database, Layout, Sparkles } from 'lucide-react';

interface TechItem {
  number: string;
  name: string;
  level: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

const STACK_DATA: TechItem[] = [
  {
    number: '001',
    name: 'Python',
    level: 'Core Competency',
    category: 'AI & Data Systems',
    description: 'Developing custom machine learning utilities, AI tokenizers, perplexity metrics, data analysis, and automation pipelines.',
    icon: <Sparkles className="w-6 h-6 text-accent" />,
    tags: ['AI PIPELINES', 'TOKENIZERS', 'AUTOMATION', 'MATH']
  },
  {
    number: '002',
    name: 'C++',
    level: 'Systems & Performance',
    category: 'Low-Level Architecture',
    description: 'Architecting system-level logic, performance-critical modules, and exploring OS concepts with Gram OS.',
    icon: <Cpu className="w-6 h-6 text-accentTwo" />,
    tags: ['SYSTEMS', 'GRAM OS', 'MEMORY MGMT', 'ALGORITHMS']
  },
  {
    number: '003',
    name: 'JavaScript',
    level: 'Advanced',
    category: 'Full-Stack Web',
    description: 'Crafting responsive user interfaces, dynamic browser logic, API integrations, and async event handling.',
    icon: <Terminal className="w-6 h-6 text-accentThree" />,
    tags: ['ES6+', 'DOM API', 'ASYNC', 'ANIMATIONS']
  },
  {
    number: '004',
    name: 'React',
    level: 'Familiar & Expanding',
    category: 'Modern Frontend',
    description: 'Building component-driven SPAs, modular UI states, hooks, and responsive multi-page web applications.',
    icon: <Braces className="w-6 h-6 text-accent" />,
    tags: ['COMPONENTS', 'STATE HOOKS', 'SPA', 'TAILWIND']
  },
  {
    number: '005',
    name: 'SQL',
    level: 'Data Architecture',
    category: 'Relational Databases',
    description: 'Schema modeling, relational indexing, performant query design, and data persistence for applications and stores.',
    icon: <Database className="w-6 h-6 text-accentTwo" />,
    tags: ['SCHEMAS', 'QUERIES', 'RELATIONAL', 'JOIN OPTS']
  },
  {
    number: '006',
    name: 'HTML & CSS',
    level: 'Pixel-Precision',
    category: 'Web Fundamentals',
    description: 'Semantic markup, accessible structures, responsive CSS architectures, and CRT/aesthetic visual engineering.',
    icon: <Layout className="w-6 h-6 text-accentThree" />,
    tags: ['SEMANTIC HTML', 'TAILWIND', 'CRT SHADERS', 'RESPONSIVE']
  }
];

export const TechStack: React.FC = () => {
  return (
    <section id="stack" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <ContentBox
          title="TECH STACK"
          eyebrow="CAPABILITIES & SUITE"
          description="A versatile toolkit balancing low-level computational efficiency with modern, fluid web and AI technologies."
          variant="green"
        />
        <div className="font-mono text-xs text-muted uppercase tracking-widest text-right hidden md:block">
          <span>06 CORE DISCIPLINES</span>
          <br />
          <span className="text-accent">SYNCHRONIZED & ACTIVE</span>
        </div>
      </div>

      {/* Tarot Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STACK_DATA.map((item) => (
          <div
            key={item.number}
            className="arch-card-wrapper group cursor-default transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(126,172,129,0.2)]"
          >
            <div className="arch-card-inner p-6 flex flex-col justify-between min-h-[350px]">
              {/* Top row: Number and Icon */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs tracking-widest text-muted border border-neutral-800 px-2.5 py-1 rounded-full bg-neutral-900">
                    {item.number}
                  </span>
                  <div className="p-2.5 rounded-full bg-neutral-800/80 border border-neutral-700/50 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                </div>

                {/* Title & Category */}
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted block mb-1">
                  {item.category}
                </span>
                <h3 className="text-3xl font-serif text-primary group-hover:text-accent transition-colors">
                  {item.name}
                </h3>
                <span className="font-mono text-[10px] text-accent font-semibold block mb-3">
                  ✦ {item.level}
                </span>

                {/* Narrative */}
                <p className="font-mono text-xs text-crt leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-800/80 mt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-800/80 text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
