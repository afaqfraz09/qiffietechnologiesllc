import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PRODUCT_PAGES } from '../data/companyData';
import { COMPANY_META } from '../data/siteArchitecture';
import { MEDIA } from '../lib/mediaAssets';

interface ProductQiffiePageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRODUCT_NAV = [
  { label: 'Overview', path: '/products/qiffie' },
  { label: 'Features', path: '/products/qiffie/features' },
  { label: 'How It Works', path: '/products/qiffie/how-it-works' },
  { label: 'Roadmap', path: '/products/qiffie/roadmap' },
  { label: 'FAQ', path: '/products/qiffie/faq' },
  { label: 'Updates', path: '/products/qiffie/updates' },
];

export const ProductQiffiePage: React.FC<ProductQiffiePageProps> = ({ currentPath, onNavigate }) => {
  const data = PRODUCT_PAGES[currentPath] || PRODUCT_PAGES['/products/qiffie'];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    ...(currentPath === '/products'
      ? []
      : currentPath === '/products/qiffie'
      ? [{ name: 'Qiffie', path: '/products/qiffie' }]
      : [
          { name: 'Qiffie', path: '/products/qiffie' },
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
        softwareSchema={{
          name: 'Qiffie Platform',
          description: data.seoDescription,
          applicationCategory: 'BusinessApplication',
          url: data.path,
        }}
      />

      {/* Sub-navigation bar */}
      <div className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <div className="flex items-center gap-6 h-12 text-xs font-semibold whitespace-nowrap">
            <a
              href="/products"
              onClick={(e) => go(e, '/products')}
              className={`h-full inline-flex items-center border-b-2 transition-colors ${
                currentPath === '/products'
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              All Products
            </a>
            {PRODUCT_NAV.map((item) => (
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
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                {data.eyebrow}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
                {data.headline}
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">{data.lead}</p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/get-a-quote"
                  onClick={(e) => go(e, '/get-a-quote')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Request Product Briefing
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/products/qiffie/features"
                  onClick={(e) => go(e, '/products/qiffie/features')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
                >
                  Explore Features
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA] shadow-sm">
                <img
                  src={MEDIA.saasPlatform}
                  alt="Qiffie SaaS platform overview interface"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Blocks */}
      <section className="py-18 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {data.blocks.map((block) => (
            <div key={block.heading} className="space-y-8">
              <div className="max-w-3xl space-y-3">
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A0F1C]">
                  {block.heading}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">{block.body}</p>
              </div>
              {block.items && block.items.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {block.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-white p-7 space-y-3"
                    >
                      <div className="font-mono text-xs text-blue-700 font-semibold">
                        {item.label}
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl bg-[#0A0F1C] text-white p-10 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl font-bold">
                Interested in deploying Qiffie for your team?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Contact our product team directly for a guided walkthrough, deployment scope, and
                roadmap discussion.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Contact Product Team
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
