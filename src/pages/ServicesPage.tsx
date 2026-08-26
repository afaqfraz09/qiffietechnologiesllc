import React, { useState } from 'react';
import { 
  Globe, 
  Smartphone, 
  Cpu, 
  Sparkles, 
  Bot, 
  Palette, 
  TrendingUp, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2, 
  Search,
  ChevronRight,
  ShieldCheck,
  Zap,
  Layers
} from 'lucide-react';
import { initialServices } from '../lib/initialData';
import { SEOHead } from '../components/common/SEOHead';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const serviceIconMap: Record<string, any> = {
    'web-development': Globe,
    'app-development': Smartphone,
    'custom-software': Cpu,
    'ai-solutions': Sparkles,
    'ai-automation': Bot,
    'ui-ux-design': Palette,
    'seo': TrendingUp,
    'website-redesign': RefreshCw,
  };

  const filteredServices = initialServices.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Enterprise Technology & AI Services | Qiffie Technologies"
        description="Explore our full engineering capabilities: custom web applications, native mobile apps, autonomous AI agents, enterprise software, and zero-trust cloud infrastructure."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Specialized Engineering Disciplines</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Extreme Performance and Unfair Competitive Advantage.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We provide specialized senior product squads across 8 core technological disciplines. Every architecture is custom-crafted to meet the highest standards of speed, reliability, and security.
          </p>

          {/* Search bar */}
          <div className="pt-2 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by discipline or tech stack (e.g. Next.js, Python, RAG)..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-colors shadow-xs"
            />
          </div>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((srv) => {
            const IconComp = serviceIconMap[srv.slug] || Layers;
            return (
              <div
                key={srv.id}
                className="group relative bg-white rounded-3xl border border-slate-200/90 hover:border-blue-400 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl shadow-xs"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 group-hover:border-blue-400 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform">
                      <IconComp className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      // 0{filteredServices.indexOf(srv) + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {srv.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {srv.shortDescription}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 pt-2">
                    {srv.solution.highlights.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {srv.techStack.slice(0, 5).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate(`/services/${srv.slug}`)}
                    className="text-sm font-bold text-slate-900 group-hover:text-blue-600 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Full Capability Breakdown</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onOpenInquiry(srv.title)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Consulting Callout */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 text-center space-y-6 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Need a Custom Cross-Discipline Architecture?
            </h3>
            <p className="text-sm text-slate-300">
              Many enterprise systems require hybrid architectures blending distributed web backends, private vector AI RAG models, and native mobile apps.
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry()}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-blue-600/30 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Request Bespoke Solution Plan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
