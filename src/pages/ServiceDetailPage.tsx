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
  ChevronDown, 
  Layers, 
  ShieldCheck, 
  Zap, 
  AlertCircle,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { initialServices, initialPortfolio } from '../lib/initialData';
import { SEOHead } from '../components/common/SEOHead';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenInquiry,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const service = initialServices.find(s => s.slug === slug) || initialServices[0];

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

  const IconComp = serviceIconMap[service.slug] || Layers;

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title={`${service.title} | Qiffie Technologies Enterprise Engineering`}
        description={service.shortDescription}
        type="service"
      />

      {/* Hero */}
      <section className="relative pb-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <button onClick={() => onNavigate('/services')} className="hover:text-blue-600">
              Services
            </button>
            <span>/</span>
            <span className="text-blue-600 font-semibold">{service.title}</span>
          </div>

          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-blue-50 border border-blue-200 text-blue-700">
              <IconComp className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Enterprise Discipline
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {service.heroTagline}
            </h1>

            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              {service.shortDescription}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => onOpenInquiry(service.title)}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Initiate {service.title} Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('/portfolio')}
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-sm border border-slate-200 hover:border-slate-300 transition-colors cursor-pointer shadow-xs"
              >
                View Related Case Studies
              </button>
            </div>
          </div>

          {/* Performance Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
            {service.metrics.map((m, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs text-center">
                <div className="text-3xl font-extrabold text-blue-600 font-mono">{m.value}</div>
                <div className="text-xs text-slate-600 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem & Solution Breakdown */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Problem */}
          <div className="p-8 sm:p-10 rounded-3xl bg-rose-50 border border-rose-200 space-y-6">
            <div className="flex items-center gap-2 text-rose-700 text-xs uppercase font-bold tracking-widest">
              <AlertCircle className="w-4 h-4" />
              The Industry Challenge
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {service.problem.headline}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.problem.description}
            </p>
            <div className="space-y-3 pt-2">
              {service.problem.painPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div className="p-8 sm:p-10 rounded-3xl bg-blue-50 border border-blue-200 space-y-6">
            <div className="flex items-center gap-2 text-blue-700 text-xs uppercase font-bold tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              The Qiffie Engineering Standard
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {service.solution.headline}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.solution.description}
            </p>
            <div className="space-y-3 pt-2">
              {service.solution.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Technical Capabilities
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              What We Build Under This Discipline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-4"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 text-xs font-mono font-bold">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{cap.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cap.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cap.technologies.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-blue-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
            Delivery Lifecycle
          </div>
          <h2 className="text-3xl font-bold text-slate-900">
            From Blueprint to Production Scale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {service.process.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 relative"
            >
              <span className="text-2xl font-black text-blue-600/30 font-mono">
                {step.step}
              </span>
              <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Validated Execution
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              Enterprise Use Cases & Measured Impact
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.useCases.map((uc, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-xs space-y-4"
              >
                <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                  {uc.industry}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{uc.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{uc.description}</p>
                <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  <span>Impact: {uc.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Technical Questions</h2>
          <p className="text-xs text-slate-500">Direct answers regarding architecture, ownership, and security.</p>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-50 to-white border border-blue-200 shadow-md text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Ready to deploy {service.title}?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Schedule a technical architecture call with our leadership. We provide a preliminary sprint plan and transparent investment proposal within 48 hours.
          </p>
          <button
            onClick={() => onOpenInquiry(service.title)}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-600/20 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
