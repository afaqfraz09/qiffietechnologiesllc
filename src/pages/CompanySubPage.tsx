import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { COMPANY_PAGES } from '../data/companyData';
import { COMPANY_META } from '../data/siteArchitecture';
import { MEDIA } from '../lib/mediaAssets';

interface CompanySubPageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const ABOUT_NAV = [
  { label: 'Overview', path: '/about' },
  { label: 'Our Story', path: '/about/our-story' },
  { label: 'Mission', path: '/about/mission' },
  { label: 'Vision', path: '/about/vision' },
  { label: 'Leadership', path: '/about/leadership' },
  { label: 'Founder', path: '/about/founder' },
  { label: 'Our Process', path: '/about/our-process' },
  { label: 'Our Technology', path: '/about/our-technology' },
];

export const CompanySubPage: React.FC<CompanySubPageProps> = ({ currentPath, onNavigate }) => {
  const data = COMPANY_PAGES[currentPath] || COMPANY_PAGES['/about'];
  const isFounder = currentPath === '/about/founder';
  const showCampus = currentPath === '/about' || currentPath === '/about/our-story';

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    ...(currentPath === '/about'
      ? [{ name: 'About', path: '/about' }]
      : [
          { name: 'About', path: '/about' },
          { name: data.title, path: data.path },
        ]),
  ];

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={data.seoTitle}
        description={data.seoDescription}
        canonicalUrl={`${COMPANY_META.website}${data.path}`}
        breadcrumbs={breadcrumbs}
        personSchema={
          isFounder
            ? {
                name: COMPANY_META.founder,
                jobTitle: COMPANY_META.founderRole,
                description: data.seoDescription,
                url: '/about/founder',
              }
            : undefined
        }
      />

      {/* Company Sub-Nav */}
      <div className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <div className="flex items-center gap-6 h-12 text-xs font-semibold whitespace-nowrap">
            {ABOUT_NAV.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => go(e, item.path)}
                className={`h-full inline-flex items-center border-b-2 transition-colors ${
                  currentPath === item.path
                    ? 'border-blue-700 text-blue-700'
                    : 'border-transparent text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-8">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className={`${isFounder || showCampus ? 'lg:col-span-7' : 'lg:col-span-9'} space-y-5`}>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                {data.eyebrow}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
                {data.headline}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">{data.lead}</p>
            </div>

            {isFounder && (
              <div className="lg:col-span-5">
                <div className="aspect-[3/4] max-w-sm lg:ml-auto overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA]">
                  <img
                    src={MEDIA.founderPortrait}
                    alt={`${COMPANY_META.founder}, ${COMPANY_META.founderRole} at ${COMPANY_META.legalName}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}

            {showCampus && (
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA]">
                  <img
                    src={MEDIA.globalCampus}
                    alt={`${COMPANY_META.legalName} international enterprise operations environment`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {data.sections.map((section) => (
            <div
              key={section.heading}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0F1C]">
                  {section.heading}
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                {section.body.map((paragraph, idx) => (
                  <p key={idx} className="text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.points && section.points.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                    {section.points.map((pt) => (
                      <div
                        key={pt.title}
                        className="rounded-xl border border-slate-200 bg-white p-6 space-y-2"
                      >
                        <h3 className="font-display text-lg font-bold text-[#0A0F1C]">{pt.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{pt.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] p-10 md:p-14">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
              {data.ctaHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              {COMPANY_META.legalName} · {COMPANY_META.email}
            </p>
          </div>
          <a
            href={data.ctaPath}
            onClick={(e) => go(e, data.ctaPath)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            {data.ctaLabel}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
