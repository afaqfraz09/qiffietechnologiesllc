import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ENTERPRISE_SERVICES, SERVICE_CATEGORIES } from '../data/servicesCatalog';
import { COMPANY_META } from '../data/siteArchitecture';
import { ServiceCategoryId } from '../types';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [queryText, setQueryText] = useState('');

  const filteredServices = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return ENTERPRISE_SERVICES.filter((srv) => {
      const catMatch = selectedCategory === 'all' || srv.category === selectedCategory;
      const textMatch =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.heroSummary.toLowerCase().includes(q) ||
        srv.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, queryText]);

  const grouped = useMemo(() => {
    return SERVICE_CATEGORIES.map((cat) => ({
      ...cat,
      services: filteredServices.filter((s) => s.category === cat.id),
    })).filter((g) => g.services.length > 0);
  }, [filteredServices]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title="Services Directory | Qiffie Technologies LLC"
        description="Explore 30+ dedicated enterprise web development, SaaS engineering, technical SEO, Google Ads, Meta Ads, and Google Merchant Center services."
        canonicalUrl={`${COMPANY_META.website}/services`}
        breadcrumbs={breadcrumbs}
      />

      {/* Header */}
      <section className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-6">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Service Architecture
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
              Dedicated capabilities across engineering, search, and paid acquisition.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Every service operates on its own comprehensive page outlining scope, technical
              methodology, comparison standards, deliverables, and frequently asked questions.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="pt-4 flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative w-full lg:max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search services..."
                aria-label="Search services"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-[#0A0F1C] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                All ({ENTERPRISE_SERVICES.length})
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-blue-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Service Directory */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {grouped.length === 0 ? (
            <div className="py-16 text-center text-slate-600">
              No services matched "{queryText}". Try clearing your search filter.
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.id} className="space-y-8">
                <div className="pb-5 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                      {group.label}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">{group.description}</p>
                  </div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {group.services.length} {group.services.length === 1 ? 'service' : 'services'}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.services.map((service) => (
                    <a
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${service.slug}`);
                      }}
                      className="group rounded-xl border border-slate-200 bg-white hover:border-blue-300 p-6 flex flex-col justify-between gap-5 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          {service.categoryLabel}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0A0F1C] group-hover:text-blue-700 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {service.heroSummary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                        Explore page
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#F7F8FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
              Not sure which service combination fits your goals?
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Tell us about your website, search challenges, or growth targets and we will outline a
              practical scope.
            </p>
          </div>
          <a
            href="/get-a-quote"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/get-a-quote');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            Request a Custom Scope
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
