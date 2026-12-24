import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { StructuredVisual } from '../components/common/StructuredVisuals';
import { MEDIA } from '../lib/mediaAssets';
import { SERVICE_BY_SLUG } from '../data/servicesCatalog';
import { COMPANY_META } from '../data/siteArchitecture';
import { EnterpriseServicePageData } from '../types';

interface EnterpriseServicePageProps {
  service: EnterpriseServicePageData;
  onNavigate: (path: string) => void;
  onOpenInquiry?: (service?: string) => void;
}

export const EnterpriseServicePage: React.FC<EnterpriseServicePageProps> = ({
  service,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  const relatedServices = service.relatedSlugs
    .map((slug) => SERVICE_BY_SLUG[slug])
    .filter(Boolean);

  const visualAsset =
    service.category === 'web' || service.category === 'engineering'
      ? MEDIA.webEngineering
      : MEDIA.growthSeoAds;

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalUrl={`${COMPANY_META.website}/services/${service.slug}`}
        modifiedTime={service.lastmod}
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: service.title,
          description: service.seoDescription,
          category: service.categoryLabel,
          url: `/services/${service.slug}`,
        }}
        faqSchema={service.faqs}
      />

      {/* 1. Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-14 md:py-22 space-y-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                {service.categoryLabel}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-[#0A0F1C] [text-wrap:balance]">
                {service.heroHeadline}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                {service.heroSummary}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                  onClick={(e) => go(e, '/get-a-quote')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  {service.heroPrimaryCta}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={service.heroSecondaryPath}
                  onClick={(e) => go(e, service.heroSecondaryPath)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
                >
                  {service.heroSecondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA]">
                <img
                  src={visualAsset}
                  alt={`${service.title} editorial illustration by ${COMPANY_META.legalName}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Service Introduction + Key Takeaways */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A0F1C]">
              {service.introduction.heading}
            </h2>
            {service.introduction.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-7 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Key Takeaways
            </div>
            <ul className="space-y-3.5">
              {service.introduction.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Why It Matters */}
      <section className="py-18 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Strategic Context
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C]">
              {service.whyItMatters.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.whyItMatters.description}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.whyItMatters.points.map((pt, idx) => (
              <div key={pt.title} className="border-t border-slate-200 pt-6 space-y-2.5">
                <div className="font-mono text-xs text-slate-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{pt.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Types / Offerings */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C]">
              {service.offeringsTypes.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.offeringsTypes.intro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offeringsTypes.items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">Best suited for:</span>{' '}
                  {item.idealFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Capabilities & Deliverables */}
      <section className="py-18 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Scope & Execution
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C]">
              {service.capabilities.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{service.capabilities.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.capabilities.groups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-7 space-y-4"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{group.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{group.summary}</p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-slate-200/80">
                  {group.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Interactive Architectural Diagram */}
      <section className="py-16 md:py-22 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <StructuredVisual category={service.category} />
        </div>
      </section>

      {/* 7. Process Timeline */}
      <section className="py-18 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Delivery Process
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C]">
              {service.processSteps.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{service.processSteps.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.steps.map((step) => (
              <div
                key={step.index}
                className="border-t-2 border-[#0A0F1C] pt-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="text-blue-700 font-semibold">{step.index}</span>
                  <span>{step.duration}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0A0F1C]">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Methodology Pillars */}
      <section className="py-18 md:py-24 bg-[#0A0F1C] text-white">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {service.methodology.heading}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              {service.methodology.subheading}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.methodology.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-slate-700 pt-6 space-y-2.5"
              >
                <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Comparison Section */}
      <section className="py-18 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C]">
              {service.responsiveOrChannelStrategy.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.responsiveOrChannelStrategy.description}
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#F7F8FA] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <th className="py-4 px-5">Dimension</th>
                  <th className="py-4 px-5">Conventional Approach</th>
                  <th className="py-4 px-5 text-blue-700">Qiffie Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {service.responsiveOrChannelStrategy.comparisons.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-5 font-semibold text-[#0A0F1C] w-1/4">{row.dimension}</td>
                    <td className="py-4 px-5 text-slate-600 w-3/8">{row.standardApproach}</td>
                    <td className="py-4 px-5 text-slate-900 font-medium bg-blue-50/30 w-3/8">
                      {row.qiffieApproach}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10. Technical Specs & Performance + 11. Security & Maintenance */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                {service.performanceAndTechnical.heading}
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {service.performanceAndTechnical.description}
              </p>
            </div>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {service.performanceAndTechnical.specs.map((spec) => (
                <div key={spec.area} className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <div className="sm:col-span-4 text-sm font-semibold text-[#0A0F1C]">{spec.area}</div>
                  <div className="sm:col-span-8 space-y-1">
                    <div className="text-xs font-mono text-blue-700">{spec.standard}</div>
                    <p className="text-sm text-slate-600 leading-relaxed">{spec.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-7 space-y-5">
            <div className="flex items-center gap-2.5 text-blue-700">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-widest">Governance</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">
              {service.securityAndMaintenance.heading}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.securityAndMaintenance.description}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-slate-100">
              {service.securityAndMaintenance.controls.map((ctrl) => (
                <li key={ctrl} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{ctrl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 12. Industry Applications & Delivery Milestones */}
      <section className="py-18 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
              {service.industryApplications.heading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.industryApplications.sectors.map((sec) => (
                <a
                  key={sec.path}
                  href={sec.path}
                  onClick={(e) => go(e, sec.path)}
                  className="p-5 rounded-xl border border-slate-200 hover:border-blue-300 bg-[#F7F8FA] hover:bg-white transition-colors space-y-1.5"
                >
                  <div className="text-sm font-bold text-[#0A0F1C]">{sec.name} →</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{sec.application}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
              {service.deliveryExpectations.heading}
            </h2>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {service.deliveryExpectations.milestones.map((m) => (
                <div key={m.phase} className="py-4 space-y-1">
                  <div className="text-sm font-semibold text-[#0A0F1C]">{m.phase}</div>
                  <div className="text-xs text-slate-600 leading-relaxed">{m.outputs}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl px-6">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-[#0A0F1C]">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-600 leading-relaxed pr-8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 md:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 space-y-8">
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">Related services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedServices.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={(e) => go(e, `/services/${rel.slug}`)}
                  className="group p-5 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-xs text-slate-500">{rel.categoryLabel}</div>
                    <div className="text-base font-bold text-[#0A0F1C] group-hover:text-blue-700 mt-1">
                      {rel.title}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 inline-flex items-center gap-1">
                    View details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 15. Consultation CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-10 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Consultation
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
                Discuss your {service.title.toLowerCase()} requirements.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send your current site URL, goals, and timeline. We respond directly from{' '}
                {COMPANY_META.email} with practical next steps.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/get-a-quote"
                onClick={(e) => go(e, '/get-a-quote')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
