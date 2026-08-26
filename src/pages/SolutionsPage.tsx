import React from 'react';
import { 
  Users, 
  Target, 
  Sparkles, 
  Server, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock,
  Layers,
  Zap
} from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const models = [
    {
      id: 'squads',
      title: 'Dedicated Product Squads',
      badge: 'Continuous High-Velocity Delivery',
      icon: Users,
      tagline: 'An elite, cross-functional engineering team embedded directly with your product leadership.',
      desc: 'Ideal for scaling enterprises that need senior engineering velocity without the 6-month recruiting cycles and overhead of hiring in-house staff.',
      structure: [
        '1 Lead Principal Architect',
        '2 Senior Full-Stack Engineers',
        '1 Senior AI / Systems Engineer',
        '1 Senior UI/UX & Design Systems Lead',
        '1 Dedicated Technical Delivery Manager'
      ],
      benefits: [
        'Onboarded and deploying working code within 7 business days',
        'Direct Slack/Discord and daily standup integration with your team',
        'Elastic scale-up or scale-down based on quarterly roadmap priorities',
        '100% intellectual property and code ownership'
      ]
    },
    {
      id: 'turnkey',
      title: 'Turnkey Milestone Delivery',
      badge: 'Guaranteed Scope & Budget',
      icon: Target,
      tagline: 'Fixed-scope, SLA-backed product engineering from initial discovery to global deployment.',
      desc: 'Ideal for discrete new product builds, greenfield MVPs, major platform redesigns, or mission-critical software initiatives requiring definitive budget predictability.',
      structure: [
        'Phase 1: Architecture & Technical Discovery',
        'Phase 2: Figma Design System & Prototypes',
        'Phase 3: Core Sprint Engineering & CI/CD',
        'Phase 4: Chaos Testing & Security Signoff',
        'Phase 5: Production Launch & 90-Day Warranty'
      ],
      benefits: [
        'Guaranteed delivery milestones with clear financial SLA terms',
        'Zero risk of budget runaway or unexpected fee escalations',
        'Comprehensive documentation and post-launch onboarding library',
        'Bi-weekly staging environment demo reviews'
      ]
    },
    {
      id: 'ai-transform',
      title: 'Enterprise AI Transformation',
      badge: 'Cognitive Automation & RAG',
      icon: Sparkles,
      tagline: 'Transforming legacy operations into autonomous, self-executing business engines.',
      desc: 'We construct private, hallucination-free AI agent swarms and RAG retrieval pipelines that connect to your proprietary databases and automate 70%+ of operational overhead.',
      structure: [
        'Data Corpus & Vector Embedding Audit',
        'Private Cloud VPC AI Infrastructure Setup',
        'Deterministic Agent Graph Orchestration (LangGraph)',
        'Human-in-the-Loop Safeguard Integration',
        'Continuous Model Precision & Latency Telemetry'
      ],
      benefits: [
        'Zero data leakage: private VPC model hosting with no public training',
        '98.5%+ citation-backed answer precision across enterprise documents',
        'Average 10x to 14x productivity multiplier across operations',
        'Direct two-way integration with your ERP and CRM databases'
      ]
    },
    {
      id: 'infrastructure',
      title: 'Cloud Infrastructure Modernization',
      badge: 'Zero-Downtime Migration',
      icon: Server,
      tagline: 'De-risking legacy monolithic systems into edge-native, auto-healing microservices.',
      desc: 'Migrate legacy PHP/WordPress/monolith codebases to modern React, Next.js, Golang, and Kubernetes clusters without a single second of production downtime.',
      structure: [
        'Monolith Domain Decomposition & BFF Architecture',
        'Automated CI/CD & Blue/Green Cutover Protocols',
        'Database ETL Migration with Checksum Parity',
        '1:1 SEO Redirect Matrix & Crawl Protection',
        'Multi-Region Cloud Failover Configuration'
      ],
      benefits: [
        'Zero downtime and 100% preservation of historical SEO equity',
        '70%+ reduction in infrastructure hosting bills via serverless autoscaling',
        'Sub-800ms global Core Web Vitals performance across all pages',
        'SOC2 Type II and Zero-Trust architecture compliance'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Enterprise Solutions & Engagement Models | Qiffie Technologies"
        description="Explore our flexible engagement models: Dedicated Senior Product Squads, Turnkey Fixed-Scope Delivery, Enterprise AI Transformation, and Cloud Modernization."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Flexible Engagement Frameworks</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Tailored Engagement Models Built Around Your Strategy.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you need an entire senior product squad to accelerate feature velocity or a fixed-scope turnkey build with guaranteed SLA timelines, we adapt to your organizational cadence.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="space-y-12">
          {models.map((model, idx) => {
            const Icon = model.icon;
            return (
              <div
                key={model.id}
                className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-lg transition-all grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
              >
                <div className="lg:col-span-2 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-blue-700 px-3 py-1 rounded-full bg-blue-50 border border-blue-200">
                        {model.badge}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      {model.title}
                    </h2>
                    <p className="text-sm font-semibold text-slate-700">
                      {model.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {model.desc}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Strategic Advantages:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {model.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Squad/Phases Box */}
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    Composition & Blueprint:
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {model.structure.map((st, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onOpenInquiry(`Inquiry for ${model.title}`)}
                    className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Configure {model.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
