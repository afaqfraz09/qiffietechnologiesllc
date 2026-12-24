import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { INDUSTRIES_DATA, IndustryPageData } from '../data/industriesLocationsData';
import { SERVICE_BY_SLUG } from '../data/servicesCatalog';
import { COMPANY_META } from '../data/siteArchitecture';

interface IndustryDetailPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({ slug, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!slug) {
    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
    ];
    return (
      <div className="bg-white text-[#0A0F1C]">
        <SEOHead
          title="Industries We Serve | Qiffie Technologies LLC"
          description="Dedicated web engineering, technical SEO, paid media, and Merchant Center frameworks tailored to e-commerce, healthcare, real estate, logistics, education, retail, startups, and professional services."
          canonicalUrl={`${COMPANY_META.website}/industries`}
          breadcrumbs={breadcrumbs}
        />
        <section className="border-b border-slate-200 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-6">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
            <div className="max-w-3xl space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Industry Practices
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
                Sector-specific architecture and acquisition strategy.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Different industries face distinct buyer scrutiny, compliance constraints, URL
                taxonomies, and advertising policies. Explore our dedicated sector playbooks.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_DATA.map((ind, idx) => (
              <a
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                onClick={(e) => go(e, `/industries/${ind.slug}`)}
                className="group rounded-xl border border-slate-200 bg-white hover:border-blue-300 p-7 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0A0F1C] group-hover:text-blue-700 transition-colors">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{ind.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  View practice
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const industry: IndustryPageData =
    INDUSTRIES_DATA.find((i) => i.slug === slug) || INDUSTRIES_DATA[0];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: industry.name, path: `/industries/${industry.slug}` },
  ];

  const relatedServices = industry.relatedServices
    .map((s) => SERVICE_BY_SLUG[s])
    .filter(Boolean);

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={`${industry.name} | Qiffie Technologies LLC`}
        description={industry.summary}
        canonicalUrl={`${COMPANY_META.website}/industries/${industry.slug}`}
        breadcrumbs={breadcrumbs}
        faqSchema={industry.faqs}
      />

      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-6">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Industry Practice
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
              {industry.name}
            </h1>
            <p className="text-xl text-slate-700 leading-relaxed">{industry.tagline}</p>
            <p className="text-base text-slate-600 leading-relaxed">{industry.summary}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/get-a-quote"
                onClick={(e) => go(e, '/get-a-quote')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Scope a Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/industries"
                onClick={(e) => go(e, '/industries')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
              >
                All Industries
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-18 md:py-22 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
            Common digital bottlenecks in this sector
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industry.challenges.map((c, idx) => (
              <div key={c.title} className="rounded-xl border border-slate-200 bg-white p-7 space-y-3">
                <div className="font-mono text-xs text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{c.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-18 md:py-22 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
            How Qiffie Technologies LLC addresses them
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {industry.solutions.map((sol) => (
              <div key={sol.title} className="border-t-2 border-[#0A0F1C] pt-6 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{sol.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{sol.detail}</p>
                </div>
                <a
                  href={sol.serviceHref}
                  onClick={(e) => go(e, sol.serviceHref)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  {sol.serviceLabel}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture & Compliance */}
      <section className="py-18 md:py-22 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">Architecture Focus</h2>
            <ul className="space-y-3">
              {industry.architectureFocus.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">
              Trust, Clarity & Governance
            </h2>
            <ul className="space-y-3">
              {industry.complianceAndTrust.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-18 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {industry.faqs.map((faq, idx) => (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full py-5 flex items-center justify-between text-left gap-4"
                >
                  <span className="font-semibold text-[#0A0F1C]">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-blue-700' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="pb-5 text-sm text-slate-600 leading-relaxed pr-8">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">
              Recommended services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={(e) => go(e, `/services/${rel.slug}`)}
                  className="p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
                >
                  <div className="text-xs text-slate-500">{rel.categoryLabel}</div>
                  <div className="text-sm font-bold text-[#0A0F1C] mt-1">{rel.title} →</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
