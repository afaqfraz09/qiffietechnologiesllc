import React, { useState, useEffect } from 'react';
import { ArrowRight, Filter, ExternalLink, Layers } from 'lucide-react';
import { PortfolioProject } from '../types';
import { getPortfolioProjects } from '../lib/firebase';
import { SEOHead } from '../components/common/SEOHead';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPortfolioProjects().then((items) => {
      setProjects(items);
      setLoading(false);
    });
  }, []);

  const categories = ['All', 'Fintech', 'Healthcare', 'Logistics', 'Enterprise SaaS'];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'All') return true;
    return p.industry.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Enterprise Case Studies & Architecture | Qiffie Technologies"
        description="Explore our proven digital flagships, high-throughput trading terminals, autonomous AI clinical triage systems, and global IoT logistics platforms."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Verified Track Record</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Case Studies in High-Stakes Engineering.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Real enterprise transformations where performance bottlenecks were eliminated, workflows were automated with AI, and massive ROI was generated.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="py-20 text-center text-slate-500">
            <div className="w-8 h-8 mx-auto border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
            Loading case studies...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onNavigate(`/portfolio/${proj.slug}`)}
                className="group bg-white rounded-3xl border border-slate-200/80 hover:border-blue-500/50 overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:shadow-slate-200"
              >
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 border border-slate-200 text-slate-800 backdrop-blur-md shadow-xs">
                        {proj.industry}
                      </span>
                    </div>

                    {proj.isFeatured && (
                      <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white shadow-md">
                        Featured Flagship
                      </span>
                    )}
                  </div>

                  <div className="p-8 space-y-4">
                    <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider">
                      {proj.client}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {proj.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {proj.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.technologies.slice(0, 5).map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-8 pt-0 space-y-4">
                  {/* Results Grid */}
                  <div className="grid grid-cols-2 gap-3 py-3 px-4 rounded-2xl bg-slate-50 border border-slate-200">
                    {proj.results.slice(0, 2).map((res, idx) => (
                      <div key={idx}>
                        <div className="text-lg font-black text-blue-600 font-mono">{res.metric}</div>
                        <div className="text-[11px] text-slate-600 truncate">{res.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors pt-2">
                    <span>View Architecture & Solution</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
