import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  Globe, 
  Smartphone, 
  Cpu, 
  Bot, 
  Palette, 
  TrendingUp, 
  RefreshCw, 
  ShieldCheck, 
  Zap, 
  Server, 
  Layers, 
  CheckCircle2, 
  Activity, 
  Star, 
  Lock, 
  BarChart3,
  ChevronRight,
  Terminal,
  ExternalLink
} from 'lucide-react';
import { initialServices, initialPortfolio, initialTestimonials } from '../lib/initialData';
import { TechStackMarquee } from '../components/common/TechStackMarquee';
import { SEOHead } from '../components/common/SEOHead';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'ai' | 'security' | 'velocity'>('architecture');
  const [selectedIndustry, setSelectedIndustry] = useState<number>(0);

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

  const industries = [
    {
      title: 'Fintech & Capital Markets',
      desc: 'Sub-millisecond trading terminals, algorithmic order routing, automated regulatory reporting, and biometric payment gateways.',
      stat: '$4.2B+ Daily Volume',
      tech: 'WASM, Golang, TimescaleDB, WebSockets'
    },
    {
      title: 'Healthcare & Life Sciences',
      desc: 'HIPAA-compliant telehealth platforms, EHR/FHIR interoperability, clinical intake RAG agents, and medical imaging AI.',
      stat: '1.4M+ Patient Encounters',
      tech: 'Python, FHIR API, Milvus RAG, React'
    },
    {
      title: 'Global Logistics & Supply Chain',
      desc: 'IoT container telemetry, autonomous dispatch algorithms, customs automation, and offline-first mobile companion apps.',
      stat: '24,000+ Monitored Units',
      tech: 'Kafka, Flutter, Mapbox GL, TimescaleDB'
    },
    {
      title: 'Enterprise B2B SaaS',
      desc: 'Multi-tenant micro-frontend platforms, role-based access control, billing orchestration, and data-dense dashboards.',
      stat: '99.99% Availability SLA',
      tech: 'React 19, TypeScript, PostgreSQL, Docker'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#FAFAFC] text-slate-900 overflow-hidden">
      <SEOHead
        title="Qiffie Technologies | Enterprise Software, AI Engineering & Digital Solutions"
        description="Qiffie Technologies designs and engineers high-performance web applications, mobile platforms, autonomous AI workflows, and digital infrastructure for high-growth enterprises."
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden">
        {/* Subtle Background Glow & Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/8 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[350px] h-[300px] bg-indigo-600/5 blur-[130px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            
            {/* Telemetry Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-slate-700"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Enterprise Software & AI Engineering Partner</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-600 font-bold">Zero-Trust Standard</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.08]"
            >
              Technology Built Around{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 bg-clip-text text-transparent">
                Your Business.
              </span>
            </motion.h1>

            {/* Supporting Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              Qiffie Technologies designs and engineers high-performance web applications, cloud infrastructure, AI systems, and digital experiences that help ambitious businesses operate, scale, and lead.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <button
                onClick={() => onOpenInquiry()}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-base transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('/portfolio')}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 font-semibold rounded-xl text-base border border-slate-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>Explore Our Work</span>
                <ExternalLink className="w-4 h-4 text-slate-500" />
              </button>
            </motion.div>

            {/* Trust Metrics Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">180+</div>
                <div className="text-xs text-slate-500 mt-0.5">Projects Delivered</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">99.99%</div>
                <div className="text-xs text-slate-500 mt-0.5">Uptime SLA Standard</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">&lt; 800ms</div>
                <div className="text-xs text-slate-500 mt-0.5">Global Core Web Vitals</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">100%</div>
                <div className="text-xs text-slate-500 mt-0.5">IP & Code Ownership</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <TechStackMarquee />

      {/* Services Overview Grid */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
                Core Engineering Disciplines
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Architected for resilience. Engineered for dominance.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                We do not use generic page builders or off-the-shelf templates. Every solution is custom-engineered to command enterprise authority.
              </p>
            </div>

            <button
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>Explore All 8 Disciplines</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initialServices.map((srv) => {
              const IconComp = serviceIconMap[srv.slug] || Layers;
              return (
                <div
                  key={srv.id}
                  onClick={() => onNavigate(`/services/${srv.slug}`)}
                  className="group relative p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 group-hover:border-blue-400 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                      {srv.title}
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.shortDescription}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono text-blue-600 font-bold">{srv.metrics[0]?.value}</span>
                    <span className="text-[11px] text-slate-500">{srv.metrics[0]?.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Technology Architecture Visualizer */}
      <section className="py-24 bg-slate-50 border-y border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Enterprise System Blueprint
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              The Qiffie High-Throughput Engineering Framework
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A breakdown of how we isolate latency, ensure zero-trust security, and coordinate multi-agent AI execution across production infrastructure.
            </p>

            {/* Architecture Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {[
                { id: 'architecture', label: 'Edge & Microservices' },
                { id: 'ai', label: 'Autonomous AI Swarm' },
                { id: 'security', label: 'Zero-Trust Security' },
                { id: 'velocity', label: 'Telemetry & CI/CD' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Display Panel */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xl">
            {activeTab === 'architecture' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="space-y-4 lg:col-span-1">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <Server className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Distributed Edge Mesh</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    By terminating requests at global edge points with Cloudflare and Vercel Edge compute, we stream server-rendered HTML within milliseconds of user interaction.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Multi-zone automatic failover
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Dynamic SSR with incremental cache invalidation
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Sub-15ms regional edge cold starts
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 space-y-3 overflow-x-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-500">
                    <span>cluster-orchestration.yaml</span>
                    <span className="text-emerald-400">● LIVE RUNTIME</span>
                  </div>
                  <pre className="text-blue-300">
{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: qiffie-edge-cluster
spec:
  replicas: 16
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  template:
    spec:
      containers:
      - name: gateway-router
        image: qiffie/core-mesh:v4.2
        resources:
          limits:
            cpu: "2000m"
            memory: "4Gi"`}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="space-y-4 lg:col-span-1">
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Autonomous Agent Swarm</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Multi-agent state machines coordinated by LangGraph. A Planner agent constructs execution steps, Worker agents execute deterministic tools, and a Critic agent verifies compliance.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Deterministic JSON parameter sandboxes
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Human-in-the-Loop confidence checkpoints
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Vector semantic distance verification
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 space-y-3 overflow-x-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-500">
                    <span>agent-state-graph.ts</span>
                    <span className="text-cyan-400">● 99.4% VERIFICATION RATE</span>
                  </div>
                  <pre className="text-cyan-300">
{`const workflow = new StateGraph<AgentState>({
  channels: agentChannels
})
  .addNode("planner", planAutonomousExecution)
  .addNode("tool_executor", executeDeterministicTools)
  .addNode("critic_verifier", verifyRegulatoryBounds)
  .addConditionalEdges("critic_verifier", (state) => {
    return state.confidenceScore > 0.95 ? "complete" : "escalate_human";
  });`}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="space-y-4 lg:col-span-1">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Zero-Trust & SOC2 Compliance</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Never trust, always verify. Every internal microservice connection enforces mutual TLS (mTLS), column-level database encryption, and automated vulnerability scanning.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      AES-256 GCM encrypted at rest & in transit
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Ephemeral 15-minute asymmetric JWT authentication
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Continuous CI/CD static security audits (SAST)
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 space-y-3 overflow-x-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-500">
                    <span>security-policy.rego</span>
                    <span className="text-rose-400">● STRICT ENFORCEMENT</span>
                  </div>
                  <pre className="text-rose-300">
{`package authz.enterprise

default allow = false

allow {
    input.method == "POST"
    input.claims.role == "enterprise_admin"
    input.tls.client_cert_valid == true
    input.request_age_seconds < 900
    crypto.verify_signature(input.signature, input.token)
}`}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'velocity' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="space-y-4 lg:col-span-1">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Continuous Deployment</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Automated pipelines with zero-downtime blue/green cutovers, synthetic load testing, and instant rollback capabilities.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Two-week sprint release velocity
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Automated 10x traffic spike load simulation
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Real-time OpenTelemetry APM tracing
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 space-y-3 overflow-x-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-500">
                    <span>telemetry-pipeline.json</span>
                    <span className="text-amber-400">● 100% REGRESSION PASS</span>
                  </div>
                  <pre className="text-amber-300">
{`{
  "pipeline_id": "qiffie-ci-production",
  "status": "PASSED",
  "benchmarks": {
    "lcp_ms": 680,
    "cls_score": 0.00,
    "security_vulnerabilities": 0,
    "unit_test_coverage": "98.4%",
    "deployment_duration": "42s"
  }
}`}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
                Proven Enterprise Outcomes
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Architectural breakthroughs delivering measurable ROI.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Explore in-depth architectural case studies across quantitative finance, healthcare AI, global logistics, and enterprise SaaS.
              </p>
            </div>

            <button
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {initialPortfolio.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                onClick={() => onNavigate(`/portfolio/${proj.slug}`)}
                className="group bg-white rounded-3xl border border-slate-200 hover:border-blue-400 overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer hover:shadow-xl"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 border border-slate-200 text-slate-800 shadow-sm backdrop-blur-md">
                      {proj.industry}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">
                      {proj.client}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                      {proj.tagline}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="grid grid-cols-2 gap-3 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    {proj.results.slice(0, 2).map((res, idx) => (
                      <div key={idx}>
                        <div className="text-base sm:text-lg font-extrabold text-blue-600">{res.metric}</div>
                        <div className="text-[10px] text-slate-500 truncate">{res.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700 group-hover:text-blue-600 transition-colors pt-2">
                    <span>Read Architectural Deep-Dive</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Matrix */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Sector Specialization
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Tailored blueprints for highly regulated and high-throughput sectors.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-md transition-all space-y-4"
              >
                <div className="text-xs font-mono text-blue-600 font-bold">0{idx + 1} // DOMAIN</div>
                <h3 className="text-lg font-bold text-slate-900">{ind.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{ind.desc}</p>
                <div className="pt-4 border-t border-slate-100 space-y-1">
                  <div className="text-xs font-bold text-emerald-600">{ind.stat}</div>
                  <div className="text-[10px] text-slate-500 font-mono truncate">{ind.tech}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
              Executive Endorsements
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trusted by enterprise CIOs and tech founders.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initialTestimonials.map((t) => (
              <div
                key={t.id}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900">{t.author}</div>
                    <div className="text-xs text-slate-500">{t.role}, {t.company}</div>
                    {t.metricsResult && (
                      <div className="text-[11px] font-semibold text-blue-600 mt-0.5">
                        {t.metricsResult}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary Conversion CTA Banner */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/40 p-8 sm:p-16 text-center space-y-8 overflow-hidden shadow-2xl">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="max-w-2xl mx-auto space-y-3">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Let’s build your definitive digital flagship.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect directly with our senior technical architects. Receive a comprehensive architectural scoping proposal and delivery roadmap within 48 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenInquiry()}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-base transition-all shadow-xl shadow-blue-600/40 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onNavigate('/contact')}
                className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-base border border-slate-600 transition-colors flex items-center justify-center cursor-pointer"
              >
                Schedule Technical Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
