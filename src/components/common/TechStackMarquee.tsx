import React from 'react';

export const TechStackMarquee: React.FC = () => {
  const technologies = [
    { name: 'React 19', category: 'Frontend', color: 'text-cyan-700' },
    { name: 'Next.js 15', category: 'Framework', color: 'text-slate-900' },
    { name: 'TypeScript', category: 'Language', color: 'text-blue-600' },
    { name: 'Python', category: 'AI & Data', color: 'text-yellow-700' },
    { name: 'PyTorch', category: 'Deep Learning', color: 'text-rose-600' },
    { name: 'LangGraph', category: 'AI Agents', color: 'text-emerald-700' },
    { name: 'Golang', category: 'Microservices', color: 'text-sky-700' },
    { name: 'PostgreSQL', category: 'Relational DB', color: 'text-indigo-700' },
    { name: 'Redis', category: 'In-Memory Caching', color: 'text-red-600' },
    { name: 'Apache Kafka', category: 'Event Streaming', color: 'text-slate-800' },
    { name: 'Kubernetes', category: 'Orchestration', color: 'text-blue-600' },
    { name: 'Docker', category: 'Containers', color: 'text-cyan-600' },
    { name: 'Flutter', category: 'Mobile App', color: 'text-sky-600' },
    { name: 'SwiftUI', category: 'Native iOS', color: 'text-orange-600' },
    { name: 'AWS Cloud', category: 'Infrastructure', color: 'text-amber-700' },
    { name: 'Google Cloud', category: 'Infrastructure', color: 'text-blue-600' },
  ];

  return (
    <div className="w-full overflow-hidden py-5 relative border-y border-slate-200 bg-slate-50/60">
      {/* Left/Right Vignette gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAFAFC] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAFAFC] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-[marquee_35s_linear_infinite] gap-4">
        {[...technologies, ...technologies].map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span className={`text-xs font-bold tracking-wide ${tech.color}`}>
              {tech.name}
            </span>
            <span className="text-[10px] uppercase font-semibold text-slate-500 border-l border-slate-200 pl-2">
              {tech.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

