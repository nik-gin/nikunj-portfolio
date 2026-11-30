import React, { useState } from 'react';
import { ContentBox } from './ContentBox';
import { Button } from './Button';
import { ExternalLink, X, Radio } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  punchline: string;
  category: string;
  role: string;
  year: string;
  description: string;
  details: string[];
  tasks?: { id: string; name: string; focus: string; domain: string }[];
  link?: string;
  linkLabel?: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: 'glove',
    title: 'Glove Clothing Brand',
    punchline: 'Apparel Design & Direct-To-Consumer Streetwear E-Commerce',
    category: 'ENTREPRENEURSHIP & E-COMMERCE',
    role: 'Founder & Full-Stack Lead',
    year: '2025–2026',
    description: 'An ambitious streetwear apparel brand conceptualized, engineered, and launched by Nikunj Chapte. Features custom product curation, responsive digital cataloging, brand identity systems, and optimized online shopping flows.',
    details: [
      'Engineered digital storefront infrastructure and responsive checkout workflows',
      'Developed modern minimalist brand identity with high-contrast aesthetic',
      'Integrated real-time catalog management and inventory pipeline',
      'Live deployment on custom domain: glove-sotre.in'
    ],
    link: 'https://glove-sotre.in',
    linkLabel: 'VISIT GLOVE STORE',
    tags: ['E-COMMERCE', 'BRAND IDENTITY', 'STREETWEAR', 'WEB ARCHITECTURE']
  },
  {
    id: 'gram-os',
    title: 'Gram OS',
    punchline: 'Experimental Lightweight Operating System & Shell Environment',
    category: 'SYSTEMS & OS DEVELOPMENT',
    role: 'Creator & Architect',
    year: '2025',
    description: 'A custom-built operating system experiment crafted in C++ exploring kernel fundamentals, process scheduling abstractions, memory pagination concepts, and an interactive command shell.',
    details: [
      'Low-level system architecture and memory initialization sequences',
      'Interactive custom CLI shell parsing user commands and filesystem operations',
      'Designed to test algorithm efficiency and minimal overhead footprint'
    ],
    linkLabel: 'INSPECT ARCHITECTURE',
    tags: ['C++', 'SYSTEMS', 'OS DESIGN', 'LOW LEVEL']
  },
  {
    id: 'ai-tokenizer',
    title: 'Word Tokenizer for AI',
    punchline: 'High-Performance Tokenization Engine for Machine Learning',
    category: 'ARTIFICIAL INTELLIGENCE',
    role: 'Algorithm Engineer',
    year: '2025',
    description: 'A custom algorithmic word & subword tokenizer engineered in Python designed for natural language preprocessing, token boundary identification, vocabulary management, and embedding pipeline preparation.',
    details: [
      'Optimized token frequency matrix calculation and regex preprocessing',
      'Custom vocabulary encoding and decoding supporting rare tokens',
      'Evaluated against standard BPE implementations for processing speed'
    ],
    linkLabel: 'VIEW TOKENIZER SPECS',
    tags: ['PYTHON', 'NLP', 'MACHINE LEARNING', 'DATA STRUCTURES']
  },
  {
    id: 'perplexity-calc',
    title: 'Perplexity Calculator for AI',
    punchline: 'Statistical Model Evaluation & Cross-Entropy Metric Engine',
    category: 'AI EVALUATION & METRICS',
    role: 'Lead Developer',
    year: '2025',
    description: 'A mathematical computation engine calculating perplexity and cross-entropy loss across model outputs. Enables automated benchmarking of probabilistic language predictions on test corpora.',
    details: [
      'Mathematical log-loss calculations over model probability distributions',
      'Configurable n-gram evaluation and smoothing algorithms',
      'Designed for benchmarking custom language generation experiments'
    ],
    linkLabel: 'EXPLORE METRICS',
    tags: ['PYTHON', 'STATISTICS', 'AI BENCHMARKS', 'LLM EVAL']
  },
  {
    id: 'iot-beginners',
    title: 'IoT for Beginners',
    punchline: 'Open-Source Hardware & Internet of Things Curriculum Contributions',
    category: 'OPEN SOURCE / EMBEDDED & IOT',
    role: 'Open-Source Contributor (R15 Tasks)',
    year: '2024–2025',
    description: 'Active open-source contributions to the widely recognized IoT for Beginners ecosystem, contributing code examples, hardware telemetry explanations, sensor integration guides, and microcontroller implementations across all 10 R15 project assignments (T041 to T050).',
    details: [
      'Completed all 10 tasks (R15-T041 through R15-T050) with unit test suites and canary assertions',
      'Engineered microcontroller hardware code snippets using C++ and Python 3 standard library',
      'Implemented sensor-message state tracing, geofencing polygons, and soil moisture hysteresis algorithms',
      'Documented step-by-step edge security threat modeling and offline message-source adapters'
    ],
    tasks: [
      { id: 'R15-T041', name: 'Spoken-Timer Security Scenarios', focus: 'Threat modeling (Asset/Threat/Control/Residual Risk) & structure validation', domain: 'Consumer IoT' },
      { id: 'R15-T042', name: 'Moisture-Control Hysteresis', focus: 'Threshold stabilization and anti-chatter actuator logic', domain: 'Farm / Agriculture' },
      { id: 'R15-T043', name: 'Geofence Membership Comparison', focus: 'Spatial polygon boundary algorithms and coordinates tracking', domain: 'Transport / Logistics' },
      { id: 'R15-T044', name: 'Sensor-Message State Trace', focus: 'Telemetry event sequencing and state transition verification', domain: 'Manufacturing' },
      { id: 'R15-T045', name: 'Offline Message-Source Adapter', focus: 'Fault-tolerant message queue buffering and reconnection ingestion', domain: 'Architecture' },
      { id: 'R15-T046', name: 'Schema-Validation Refactor', focus: 'Payload structure verification, type casting, and anomaly isolation', domain: 'Edge Systems' },
      { id: 'R15-T047', name: 'Worked Sensor-Message Regression', focus: 'Telemetry baseline evaluation and delta variance regression testing', domain: 'Data Analytics' },
      { id: 'R15-T048', name: 'Three-Size Message Evaluation', focus: 'Payload serialization profiling, network efficiency, and sizing tiers', domain: 'Networking' },
      { id: 'R15-T049', name: 'Edge Security Scenario Recovery', focus: 'Fail-safe state recovery under simulated tampering and spoofing', domain: 'Security' },
      { id: 'R15-T050', name: 'Geofence Applied Assessment', focus: 'Full spatial pipeline verification and automated alert triggering', domain: 'Transport' }
    ],
    link: 'https://github.com/nik-gin/IoT-For-Beginners/tree/R15-all-tasks',
    linkLabel: 'VIEW GITHUB BRANCH (R15)',
    tags: ['IOT', 'PYTHON', 'C++', 'SENSORS', '10 R15 TASKS', 'OPEN SOURCE']
  },
  {
    id: 'sn-app',
    title: 'SN App Contributions',
    punchline: 'Open-Source & Platform Feature Contributions',
    category: 'OPEN SOURCE / PLATFORM',
    role: 'Core Contributor',
    year: '2024–2025',
    description: 'Key open-source and ecosystem code contributions to the SN App project, improving application responsiveness, refining component layouts, and implementing bug resolutions.',
    details: [
      'Contributed modular UI components and responsive styling fixes',
      'Refactored data fetching logic to eliminate render bottlenecks',
      'Collaborated on git workflows and pull request reviews'
    ],
    link: 'https://github.com/nik-gin',
    linkLabel: 'VIEW REPO CONTRIBUTIONS',
    tags: ['JAVASCRIPT', 'REACT', 'GIT CONTRIBUTIONS', 'OPEN SOURCE']
  }
];

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-8 max-w-6xl mx-auto relative">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <ContentBox
          title="SELECTED WORK"
          eyebrow="PORTFOLIO & VENTURES"
          description="A curated compilation of entrepreneurial ventures, custom systems architecture, and AI research tools."
          variant="purple"
          icon={
            /* Tailor'd Concentric Eye SVG */
            <svg className="w-5 h-5 text-accentTwo stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
              <ellipse cx="12" cy="12" rx="9" ry="6" />
              <circle cx="12" cy="12" r="3" />
              <circle cx="12" cy="12" r="1" fill="currentColor" />
            </svg>
          }
        />
        <div className="font-mono text-xs text-muted uppercase tracking-widest text-right hidden md:block">
          <span>06 FEATURED RELEASES</span>
          <br />
          <span className="text-accentTwo">CRAFTED & DEPLOYED</span>
        </div>
      </div>

      {/* Arched Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="arch-card-wrapper group cursor-pointer transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(187,123,252,0.25)]"
          >
            <div className="arch-card-inner p-6 flex flex-col justify-between min-h-[420px]">
              <div>
                {/* Arched Top Header with Concentric Eye */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] tracking-widest text-accentTwo uppercase border border-accentTwo/30 px-2.5 py-0.5 rounded-full bg-accentTwo/10">
                    {project.category}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-accentTwo/40 flex items-center justify-center text-accentTwo group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 stroke-current fill-none stroke-[1.8]" viewBox="0 0 24 24">
                      <ellipse cx="12" cy="12" rx="9" ry="6" />
                      <circle cx="12" cy="12" r="3" />
                      <circle cx="12" cy="12" r="1" fill="currentColor" />
                    </svg>
                  </div>
                </div>

                {/* Title & Punchline */}
                <h3 className="text-3xl font-serif text-primary group-hover:text-accentTwo transition-colors mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className="font-serif italic text-base text-crt mb-3">
                  {project.punchline}
                </p>

                {/* Summary */}
                <p className="font-mono text-xs text-crt leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* 10 Tasks indicator for IoT */}
                {project.tasks && (
                  <div className="mt-3 py-1.5 px-2.5 rounded-lg bg-accentTwo/10 border border-accentTwo/30 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-accentTwo font-semibold">
                      10 APPLIED TASKS (T041–T050)
                    </span>
                    <span className="font-mono text-[9px] text-accent font-bold">
                      ✓ PASS
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Section */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80">
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-neutral-800/90 text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between font-mono text-xs text-accentTwo group-hover:underline">
                  <span>INSPECT DETAILS</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-3xl p-5 sm:p-8 shadow-2xl max-h-[85vh] flex flex-col justify-between overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-muted hover:text-white p-1.5 rounded-full border border-neutral-700 bg-neutral-800/80 z-10"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="pr-10 sm:pr-12">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="font-mono text-xs text-accentTwo uppercase px-2.5 py-0.5 rounded bg-accentTwo/10 border border-accentTwo/30">
                  {selectedProject.category}
                </span>
                <span className="font-mono text-xs text-muted">✦ {selectedProject.year}</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif text-primary mb-2">
                {selectedProject.title}
              </h2>
              <p className="font-serif italic text-lg sm:text-xl text-accentTwo mb-5">
                {selectedProject.punchline}
              </p>

              <div className="font-mono text-xs text-muted mb-3">
                ROLE: <span className="text-primary font-medium">{selectedProject.role}</span>
              </div>

              <p className="font-mono text-xs sm:text-sm leading-relaxed text-crt mb-5">
                {selectedProject.description}
              </p>

              {/* Key Deliverables */}
              <div className="mb-5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">
                  KEY DELIVERABLES & ARCHITECTURE:
                </h4>
                <ul className="space-y-1.5">
                  {selectedProject.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 font-mono text-xs text-crt">
                      <span className="text-accentTwo mt-0.5">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 10 Applied Tasks (if applicable) */}
              {selectedProject.tasks && (
                <div className="mb-6 p-4 rounded-2xl bg-neutral-950/70 border border-neutral-800">
                  <div className="flex items-center justify-between mb-3 border-b border-neutral-800/80 pb-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-accentTwo font-semibold">
                      ALL 10 R15 APPLIED TASKS (T041 – T050):
                    </h4>
                    <span className="font-mono text-[10px] text-accent">10 / 10 VERIFIED</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {selectedProject.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800/80 flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-mono text-[10px] text-accentTwo font-bold">
                            {task.id}
                          </span>
                          <span className="font-mono text-[9px] uppercase px-1.5 py-0.2 rounded bg-neutral-800 text-muted">
                            {task.domain}
                          </span>
                        </div>
                        <span className="font-serif text-sm text-primary leading-tight mb-1">
                          {task.name}
                        </span>
                        <span className="font-mono text-[9px] text-crt/80 leading-normal">
                          {task.focus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-neutral-800 text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-800 mt-2">
              {selectedProject.link && (
                <Button href={selectedProject.link} variant="purple" className="text-xs sm:text-sm">
                  {selectedProject.linkLabel || 'VISIT LIVE SITE'}
                </Button>
              )}
              <Button onClick={() => setSelectedProject(null)} variant="green" className="text-xs sm:text-sm">
                CLOSE PREVIEW
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
