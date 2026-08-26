import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  TrendingUp, 
  Building,
  Calendar,
  Sparkles,
  ChevronLeft
} from 'lucide-react';
import { PortfolioProject } from '../types';
import { getPortfolioProjectBySlug, getPortfolioProjects } from '../lib/firebase';
import { SEOHead } from '../components/common/SEOHead';

interface PortfolioDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const PortfolioDetailPage: React.FC<PortfolioDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenInquiry,
}) => {
  const [project, setProject] = useState<PortfolioProject | null>(null);
  const [related, setRelated] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getPortfolioProjectBySlug(slug).then((proj) => {
      setProject(proj);
      setLoading(false);
    });

    getPortfolioProjects().then((all) => {
      setRelated(all.filter(p => p.slug !== slug).slice(0, 2));
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] pt-40 pb-24 text-center text-slate-500">
        <div className="w-8 h-8 mx-auto border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        Loading architectural case study...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FAFAFC] pt-40 pb-24 text-center text-slate-600 space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">Case Study Not Found</h1>
        <p>The requested case study could not be located in our archive.</p>
        <button
          onClick={() => onNavigate('/portfolio')}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-md shadow-blue-600/20"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title={`${project.title} | Case Study`}
        description={project.description}
        ogImage={project.coverImage}
        type="article"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <button onClick={() => onNavigate('/portfolio')} className="hover:text-blue-600">
            Portfolio
          </button>
          <span>/</span>
          <span className="text-slate-400">{project.industry}</span>
          <span>/</span>
          <span className="text-blue-600 font-semibold truncate max-w-xs">{project.title}</span>
        </div>

        {/* Hero & Executive Summary */}
        <div className="space-y-8">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
              <span>{project.industry}</span>
              <span className="text-slate-400">•</span>
              <span>{project.projectType}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-slate-600 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs text-xs">
            <div>
              <span className="text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Client
              </span>
              <span className="text-slate-900 font-bold text-sm">{project.client}</span>
            </div>

            <div>
              <span className="text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Sector
              </span>
              <span className="text-slate-900 font-bold text-sm">{project.industry}</span>
            </div>

            <div>
              <span className="text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                Published
              </span>
              <span className="text-slate-900 font-bold text-sm">{project.publishedDate}</span>
            </div>

            <div>
              <span className="text-slate-500 uppercase tracking-wider font-semibold block mb-1">
                System Status
              </span>
              <span className="text-emerald-600 font-bold text-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Production
              </span>
            </div>
          </div>
        </div>

        {/* Cover Hero Image */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-lg h-[340px] sm:h-[480px] bg-slate-100">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Quantified Results Bar */}
        <div className="space-y-4">
          <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
            Measured Operational Impact
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.results.map((res, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-black text-blue-600 font-mono">
                  {res.metric}
                </div>
                <div className="text-xs text-slate-600">{res.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Sections: Challenge, Architecture, Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-6">
          
          <div className="lg:col-span-2 space-y-12">
            
            {/* The Challenge */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 text-xs font-mono font-bold">
                  01
                </div>
                The Architectural Challenge
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* The Architecture */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 text-xs font-mono font-bold">
                  02
                </div>
                System Architecture & Data Flows
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.architecture}
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-blue-700 space-y-1 overflow-x-auto">
                <div className="text-slate-500">// Production Cluster Topology</div>
                <div>Client Requests → Global Edge Router → Microservices Cluster → Redis Pub/Sub → Database Cluster</div>
              </div>
            </div>

            {/* The Solution */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 text-xs font-mono font-bold">
                  03
                </div>
                The Qiffie Engineered Solution
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Gallery */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Interface & Visual Artifacts</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.galleryImages.map((img, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden border border-slate-200 h-52 bg-slate-100 shadow-xs">
                      <img src={img} alt={`${project.title} screenshot ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Tech Stack Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm uppercase font-bold tracking-wider text-slate-900">
                Technology Stack Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono text-blue-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Inquiry Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-b from-blue-50 to-white border border-blue-200 shadow-sm space-y-4 text-center">
              <Sparkles className="w-8 h-8 text-blue-600 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">
                Have a similar challenge in {project.industry}?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Our senior architects can draft a customized blueprint tailored to your latency, scale, and compliance constraints.
              </p>
              <button
                onClick={() => onOpenInquiry(`Similar to ${project.title}`)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Related Case Studies */}
        {related.length > 0 && (
          <div className="pt-12 border-t border-slate-200 space-y-8">
            <h3 className="text-2xl font-bold text-slate-900">Related Case Studies</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onNavigate(`/portfolio/${rel.slug}`)}
                  className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-md transition-all cursor-pointer flex gap-4 items-center"
                >
                  <img src={rel.coverImage} alt={rel.title} className="w-24 h-24 rounded-2xl object-cover shrink-0 bg-slate-100" />
                  <div>
                    <span className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider">{rel.industry}</span>
                    <h4 className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1">{rel.title}</h4>
                    <p className="text-xs text-slate-600 line-clamp-1 mt-1">{rel.tagline}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
