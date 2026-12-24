import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Globe } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LOCATIONS_DATA } from '../data/industriesLocationsData';
import { COMPANY_META } from '../data/siteArchitecture';
import { MEDIA } from '../lib/mediaAssets';

interface LocationDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const LocationDetailPage: React.FC<LocationDetailPageProps> = ({ slug, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const location = LOCATIONS_DATA.find((l) => l.slug === slug) || LOCATIONS_DATA[0];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations/usa' },
    { name: location.country, path: `/locations/${location.slug}` },
  ];

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={`${location.country} — Web Engineering, SEO & Paid Media | Qiffie Technologies LLC`}
        description={location.summary}
        canonicalUrl={`${COMPANY_META.website}/locations/${location.slug}`}
        breadcrumbs={breadcrumbs}
        faqSchema={location.faqs}
      />

      {/* Region Switcher */}
      <div className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 h-12 text-xs font-semibold overflow-x-auto whitespace-nowrap">
          {LOCATIONS_DATA.map((loc) => (
            <a
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              onClick={(e) => go(e, `/locations/${loc.slug}`)}
              className={`h-full inline-flex items-center border-b-2 transition-colors ${
                loc.slug === location.slug
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              {loc.country}
            </a>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                {location.regionLabel} · {location.country}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
                {location.headline}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                {location.summary}
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <Globe className="w-4 h-4 text-blue-700" />
                <span>{location.timeZoneNote}</span>
              </div>
              <div className="pt-2">
                <a
                  href="/get-a-quote"
                  onClick={(e) => go(e, '/get-a-quote')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Request a Regional Consultation
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA]">
                <img
                  src={MEDIA.globalCampus}
                  alt={`Qiffie Technologies LLC international delivery for ${location.country}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Context & Approach */}
      <section className="py-18 md:py-22 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
              Key priorities in {location.country}
            </h2>
            <ul className="space-y-3.5">
              {location.marketContext.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {location.deliveryApproach.map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
                <h3 className="font-display text-lg font-bold text-[#0A0F1C]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Services */}
      <section className="py-18 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">
            Frequently requested capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {location.focusServices.map((srv) => (
              <a
                key={srv.href}
                href={srv.href}
                onClick={(e) => go(e, srv.href)}
                className="group p-6 rounded-xl border border-slate-200 hover:border-blue-300 bg-[#F7F8FA] hover:bg-white transition-colors space-y-2.5"
              >
                <h3 className="font-display text-xl font-bold text-[#0A0F1C] group-hover:text-blue-700">
                  {srv.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{srv.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 pt-1">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-18 bg-[#F7F8FA]">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">Questions</h2>
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl px-6">
            {location.faqs.map((faq, idx) => (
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
    </div>
  );
};
