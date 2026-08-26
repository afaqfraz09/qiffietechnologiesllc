import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  Cpu, 
  Palette, 
  Code2, 
  ShieldAlert, 
  Rocket,
  Clock,
  FileCheck
} from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const steps = [
    {
      phase: 'Phase 01',
      title: 'Technical Discovery & Feasibility Modeling',
      duration: 'Week 1',
      icon: Search,
      desc: 'We deconstruct your operational bottlenecks, audit existing legacy systems, model concurrency and data throughput requirements, and formulate clear non-functional benchmarks.',
      deliverables: ['System Requirements Specification (SRS)', 'Data Architecture Blueprint', 'Risk & Compliance Matrix', 'Sprint Velocity Roadmap']
    },
    {
      phase: 'Phase 02',
      title: 'Domain-Driven System Architecture',
      duration: 'Week 2',
      icon: Cpu,
      desc: 'Our Principal Architects design the microservices topology, database schemas, edge routing, caching strategies, and API contracts before any production code is drafted.',
      deliverables: ['Cloud Topology Schema (AWS/GCP/Azure)', 'Database ERD & Indexing Strategy', 'OpenAPI / GraphQL Schema Definitions', 'Zero-Trust Security Blueprint']
    },
    {
      phase: 'Phase 03',
      title: 'Design Systems & High-Density UX',
      duration: 'Weeks 2 – 3',
      icon: Palette,
      desc: 'We build production-ready Figma component libraries with strict typographic scales, optical balance, dark/light modes, and interactive prototypes for stakeholder validation.',
      deliverables: ['Full Figma Token & Component Library', 'Interactive Clickable Prototypes', 'Responsive Layout Breakpoints Matrix', 'WCAG AAA Accessibility Audit']
    },
    {
      phase: 'Phase 04',
      title: 'Iterative Sprint Engineering',
      duration: 'Weeks 4 – 10',
      icon: Code2,
      desc: 'Senior engineering squads execute bi-weekly sprints deploying working, tested code to private staging environments with automated CI/CD and comprehensive unit/integration test coverage.',
      deliverables: ['Bi-Weekly Production-Grade Releases', 'Automated Test Suites (95%+ Coverage)', 'Telemetry & Tracing Integration', 'Sprint Progress Dashboards']
    },
    {
      phase: 'Phase 05',
      title: 'Chaos Engineering & Security Hardening',
      duration: 'Weeks 10 – 11',
      icon: ShieldAlert,
      desc: 'We simulate 10x traffic spikes, execute automated penetration tests, verify SOC2/HIPAA compliance guardrails, and fine-tune Core Web Vitals to sub-800ms thresholds.',
      deliverables: ['10x Load & Stress Test Reports', 'Automated Penetration Scan Signoff', 'Core Web Vitals Benchmark Report', 'Disaster Recovery Failover Verification']
    },
    {
      phase: 'Phase 06',
      title: 'Global Launch & Autonomous Scale',
      duration: 'Week 12+',
      icon: Rocket,
      desc: 'Zero-downtime DNS cutover, edge CDN warm-up, and complete repository and documentation handover, followed by continuous 24/7 telemetry monitoring.',
      deliverables: ['100% Source Code & IP Handover', 'Executive Developer Documentation', '24/7 SLA Telemetry Monitoring', 'Post-Launch Tuning & Support']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Our Engineering Process & Methodology | Qiffie Technologies"
        description="Explore the 6-phase engineering lifecycle used by Qiffie Technologies to deliver mission-critical software on time, on budget, and with zero downtime."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Rigorous Engineering Lifecycle</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            How We Guarantee Velocity, Quality, and Mathematical Precision.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every Qiffie project follows our proven 6-stage engineering lifecycle—combining rapid two-week delivery cycles with uncompromising quality gates and zero-trust security.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="space-y-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-lg transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              >
                <div className="space-y-4 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-blue-700 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                      {step.phase}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {step.duration}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <Icon className="w-6 h-6 text-blue-600 shrink-0" />
                    {step.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="lg:w-80 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 shrink-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    Key Deliverables
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {step.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-50 to-white border border-blue-200 shadow-md p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Ready to initiate Phase 01 for your project?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Schedule a scoping session with our lead architects to review your technical requirements and receive a comprehensive delivery timeline.
          </p>
          <button
            onClick={() => onOpenInquiry()}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-blue-600/20 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Schedule Scoping Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
