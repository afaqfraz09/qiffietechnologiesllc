import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Activity, 
  Truck, 
  Layers, 
  ShoppingBag, 
  Building2, 
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const sectors = [
    {
      title: 'Fintech & Capital Markets',
      icon: TrendingUp,
      headline: 'Sub-millisecond execution engines and zero-trust financial platforms.',
      desc: 'We engineer institutional trading terminals, algorithmic execution engines, automated KYC/AML pipelines, biometric payment gateways, and real-time ledger synchronization.',
      metrics: '$4.2B+ Daily Volume Handled',
      capabilities: ['WASM Order Books', 'Fix Protocol Routing', 'Real-Time Ledger Audits', 'PCI-DSS & SOC2 Certified']
    },
    {
      title: 'Healthcare & Life Sciences',
      icon: Activity,
      headline: 'HIPAA-compliant telehealth platforms and clinical diagnostic RAG agents.',
      desc: 'We develop secure EHR/FHIR interoperability layers, clinical intake RAG agents, encrypted medical imaging pipelines, and WebRTC telehealth portals.',
      metrics: '1.4M+ Patient Encounters',
      capabilities: ['HL7 / FHIR Integration', 'Milvus Clinical RAG', 'End-to-End Encrypted WebRTC', 'HIPAA & BAA Ready']
    },
    {
      title: 'Logistics & Supply Chain',
      icon: Truck,
      headline: 'Real-time IoT telemetry grids and autonomous fleet dispatch algorithms.',
      desc: 'We architect distributed Apache Kafka event streams tracking global container units, dynamic route re-optimization algorithms, and offline-first mobile companion apps.',
      metrics: '24,000+ Monitored Cargo Units',
      capabilities: ['Kafka Telemetry Pipelines', 'Offline-First Geo Tracking', 'Automated Customs EDI', 'TimescaleDB Analytics']
    },
    {
      title: 'Enterprise B2B SaaS',
      icon: Layers,
      headline: 'Multi-tenant platforms engineered for rapid scale and high retention.',
      desc: 'We build high-density analytics dashboards, granular RBAC permission engines, billing and subscription automation, and micro-frontend architectures.',
      metrics: '99.99% Availability SLA',
      capabilities: ['React 19 & Next.js 15', 'Stripe Billing Orchestration', 'Granular IAM & Audit Trails', 'Zero-Downtime CI/CD']
    },
    {
      title: 'Modern E-Commerce & Retail',
      icon: ShoppingBag,
      headline: 'Headless storefronts with sub-800ms page loads and autonomous merchandising.',
      desc: 'We replace sluggish Shopify/Magento templates with edge-rendered headless stores, AI product recommendation engines, and high-concurrency flash sale architectures.',
      metrics: '3.8x Conversion Rate Lift',
      capabilities: ['Headless Shopify / Commerce Layer', 'Edge-Rendered SSR', 'Dynamic Search & Vector Recs', 'Sub-Second Checkout']
    },
    {
      title: 'Commercial Real Estate & PropTech',
      icon: Building2,
      headline: 'Automated deal underwriting engines and spatial asset management.',
      desc: 'We construct algorithmic financial modeling portals that analyze property portfolios in seconds, interactive 3D spatial floorplans, and automated lease extraction AI.',
      metrics: '78% Faster Underwriting',
      capabilities: ['Document AI Lease Parsing', 'Interactive 3D Virtual Tours', 'Automated Cash Flow Models', 'ERP & Yardi Integration']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Industries & Sectors | Qiffie Technologies"
        description="Specialized technological transformation blueprints for Fintech, Healthcare, Logistics, SaaS, E-Commerce, and PropTech."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Domain-Specific Blueprints</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Specialized Engineering for Complex Industries.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every industry has unique latency thresholds, regulatory compliance mandates, and data topologies. We build bespoke systems engineered specifically for your domain reality.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">{sec.title}</h2>
                  <p className="text-xs font-semibold text-blue-600">{sec.headline}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{sec.desc}</p>

                  <div className="space-y-2 pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Key Capabilities:
                    </div>
                    {sec.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="text-xs text-slate-700 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div className="text-xs font-bold text-emerald-700">{sec.metrics}</div>
                  <button
                    onClick={() => onOpenInquiry(`Consultation for ${sec.title}`)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
