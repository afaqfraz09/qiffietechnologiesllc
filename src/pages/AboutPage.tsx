import React from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Sparkles, 
  Globe, 
  CheckCircle2, 
  ArrowRight, 
  Terminal, 
  Lock,
  Layers,
  Award,
  Users
} from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const leadership = [
    {
      name: 'Alexander Vance',
      role: 'Chief Executive Officer & Founder',
      bio: 'Former principal distributed systems architect with 15+ years leading high-concurrency infrastructure and algorithmic trading platforms.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Dr. Elena Rostova',
      role: 'Chief Technology Officer & AI Lead',
      bio: 'PhD in Machine Learning. Pioneer in production multi-agent RAG architectures and zero-latency inference optimization.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Marcus Chen',
      role: 'Head of Product Design & UX',
      bio: 'Former design systems lead specializing in dense, high-efficiency interfaces for quantitative finance, cybersecurity, and SaaS.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const values = [
    {
      title: 'Senior Craftsmanship Only',
      desc: 'We do not hire junior developers to learn on your budget. Every Qiffie squad is composed exclusively of seasoned Staff and Principal engineers.'
    },
    {
      title: '100% Intellectual Property Ownership',
      desc: 'No proprietary lock-in. You retain 100% legal ownership of all source code, design systems, algorithms, and infrastructure definitions upon milestone signoff.'
    },
    {
      title: 'Mathematical Rigor & Zero-Trust Security',
      desc: 'We engineer with strict mathematical precision: automated regression tests, mTLS encryption, SOC2 Type II protocols, and sub-second performance budgets.'
    },
    {
      title: 'Transparent & Predictable Delivery',
      desc: 'Bi-weekly deployed software milestones, transparent sprint tracking, and continuous communication with zero agency jargon.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="About Qiffie Technologies | Enterprise Technology & AI Partner"
        description="Learn about Qiffie Technologies: our leadership, engineering philosophy, zero-trust security standards, and dedication to building mission-critical digital flagships."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Engineering Culture & Heritage</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Building the Digital Infrastructure That Powers Tomorrow’s Industry Leaders.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Qiffie Technologies was founded on a simple premise: ambitious enterprises deserve elite engineering partners who treat their technical benchmarks as mission-critical.
          </p>
        </div>

        {/* Narrative & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              We Reject Mediocrity and Disposable Templates.
            </h2>
            <p>
              In an era dominated by sluggish low-code platforms and generic agency templates, Qiffie Technologies stands for uncompromised engineering craft. We build bespoke software systems, high-frequency trading terminals, autonomous AI swarms, and edge-native web platforms that scale effortlessly to millions of transactions.
            </p>
            <p>
              Our multidisciplinary squads integrate directly into your organization, collaborating with your executive team to turn complex technical challenges into durable competitive advantages.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-2xl font-black text-blue-600 font-mono">180+</div>
                <div className="text-xs text-slate-500 mt-1">Enterprise Solutions Deployed</div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-2xl font-black text-emerald-600 font-mono">99.99%</div>
                <div className="text-xs text-slate-500 mt-1">Uptime SLA Standard</div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Our Core Operating Principles
            </div>
            <div className="space-y-4">
              {values.map((v, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    {v.title}
                  </div>
                  <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Executive Leadership */}
        <div className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Executive Leadership
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              Led by Practitioners, Not Salespeople
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4"
              >
                <img
                  src={leader.avatar}
                  alt={leader.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-slate-200"
                />
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{leader.name}</h3>
                  <div className="text-xs font-semibold text-blue-600">{leader.role}</div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Global HQ & Enterprise SLA Banner */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">Headquartered in New York. Engineering Globally.</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              One World Trade Center, Suite 8500, New York, NY 10007 • 24/7 Enterprise Tier-1 Support SLA
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry()}
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-blue-600/30 shrink-0 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Partner With Qiffie</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
