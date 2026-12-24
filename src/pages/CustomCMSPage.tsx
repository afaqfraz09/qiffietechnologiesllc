import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageDocument } from '../types';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { COMPANY_META } from '../data/siteArchitecture';

interface CustomCMSPageProps {
  page: PageDocument;
  onNavigate: (path: string) => void;
}

export const CustomCMSPage: React.FC<CustomCMSPageProps> = ({ page, onNavigate }) => {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: page.title, path: `/${page.slug}` },
  ];

  const visibleSections = (page.sections || []).filter((s) => s.isVisible);
  const firstHero = visibleSections.find((s) => s.type === 'hero');

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={page.seoTitle || `${page.title} | ${COMPANY_META.legalName}`}
        description={page.seoDescription || page.description}
        canonicalUrl={page.canonicalUrl || `${COMPANY_META.website}/${page.slug}`}
        noIndex={Boolean(page.noIndex) || page.status === 'draft'}
        modifiedTime={page.lastUpdated}
        breadcrumbs={breadcrumbs}
      />

      {!firstHero && (
        <section className="border-b border-slate-200 bg-[#F7F8FA]">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 space-y-5">
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
              {page.title}
            </h1>
            {page.description && (
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                {page.description}
              </p>
            )}
          </div>
        </section>
      )}

      {visibleSections.map((sec, idx) => {
        if (sec.type === 'hero') {
          return (
            <section key={sec.id} className="border-b border-slate-200 bg-[#F7F8FA]">
              <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-6">
                <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
                <div className="max-w-3xl space-y-4">
                  {sec.subtitle && (
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                      {sec.subtitle}
                    </div>
                  )}
                  <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
                    {sec.title || page.title}
                  </h1>
                  {sec.content && (
                    <p className="text-lg text-slate-600 leading-relaxed">{sec.content}</p>
                  )}
                  {sec.buttonText && sec.buttonLink && (
                    <div className="pt-2">
                      <a
                        href={sec.buttonLink}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(sec.buttonLink!);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold"
                      >
                        {sec.buttonText}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === 'features' || sec.type === 'stats' || sec.type === 'faq') {
          return (
            <section
              key={sec.id}
              className={`py-16 md:py-22 border-b border-slate-200 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F8FA]'
              }`}
            >
              <div className="max-w-7xl mx-auto px-6 space-y-8">
                {sec.title && (
                  <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">{sec.title}</h2>
                )}
                {sec.content && (
                  <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                    {sec.content}
                  </p>
                )}
                {sec.items && sec.items.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sec.items.map((item, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-slate-200 bg-white p-6 space-y-2"
                      >
                        <h3 className="font-display text-lg font-bold text-[#0A0F1C]">
                          {item.heading}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        }

        if (sec.type === 'cta') {
          return (
            <section key={sec.id} className="py-16 md:py-20 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="rounded-2xl bg-[#0A0F1C] text-white p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-xl space-y-2">
                    <h2 className="font-display text-3xl font-bold">{sec.title}</h2>
                    {sec.content && <p className="text-slate-300 text-sm">{sec.content}</p>}
                  </div>
                  {sec.buttonText && (
                    <a
                      href={sec.buttonLink || '/get-a-quote'}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(sec.buttonLink || '/get-a-quote');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold whitespace-nowrap shrink-0"
                    >
                      {sec.buttonText}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={sec.id}
            className={`py-16 md:py-20 border-b border-slate-200 ${
              idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F8FA]'
            }`}
          >
            <div className="max-w-4xl mx-auto px-6 space-y-4">
              {sec.title && (
                <h2 className="font-display text-3xl font-bold text-[#0A0F1C]">{sec.title}</h2>
              )}
              {sec.content && (
                <p className="text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
