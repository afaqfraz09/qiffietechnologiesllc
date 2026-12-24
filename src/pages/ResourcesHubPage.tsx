import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  GLOSSARY_TERMS,
  RESOURCE_GUIDES,
  COMPANY_NEWS,
  GLOBAL_FAQS,
} from '../data/industriesLocationsData';
import { getBlogPosts, getPortfolioProjects } from '../lib/firebase';
import { BlogPost, PortfolioProject } from '../types';
import { COMPANY_META } from '../data/siteArchitecture';

export type ResourceView =
  | 'resources'
  | 'articles'
  | 'guides'
  | 'case-studies'
  | 'faqs'
  | 'glossary'
  | 'knowledge-center'
  | 'news';

interface ResourcesHubPageProps {
  view: ResourceView;
  onNavigate: (path: string) => void;
}

const RESOURCE_TABS: { label: string; view: ResourceView; path: string }[] = [
  { label: 'Overview', view: 'resources', path: '/resources' },
  { label: 'Articles', view: 'articles', path: '/articles' },
  { label: 'Guides', view: 'guides', path: '/guides' },
  { label: 'Case Studies', view: 'case-studies', path: '/case-studies' },
  { label: 'Knowledge Center', view: 'knowledge-center', path: '/knowledge-center' },
  { label: 'Glossary', view: 'glossary', path: '/glossary' },
  { label: 'FAQs', view: 'faqs', path: '/faqs' },
  { label: 'News', view: 'news', path: '/news' },
];

const META_BY_VIEW: Record<ResourceView, { title: string; headline: string; desc: string; path: string }> = {
  resources: {
    title: 'Resource Library | Qiffie Technologies LLC',
    headline: 'Technical guides, editorial research, and reference documentation.',
    desc: 'Browse Qiffie Technologies LLC articles, operational guides, case studies, glossary definitions, FAQs, and company announcements.',
    path: '/resources',
  },
  articles: {
    title: 'Articles | Qiffie Technologies LLC',
    headline: 'Engineering, SEO, and paid acquisition articles.',
    desc: 'In-depth technical and strategic essays published by Qiffie Technologies LLC.',
    path: '/articles',
  },
  guides: {
    title: 'Operational Guides | Qiffie Technologies LLC',
    headline: 'Structured playbooks for migrations, technical SEO, and Merchant Center.',
    desc: 'Actionable checklists and operational guides from the Qiffie engineering and growth teams.',
    path: '/guides',
  },
  'case-studies': {
    title: 'Case Studies | Qiffie Technologies LLC',
    headline: 'Representative project architectures and delivery engagements.',
    desc: 'Review selected engineering builds, technical architectures, and digital platforms delivered by Qiffie Technologies LLC.',
    path: '/case-studies',
  },
  faqs: {
    title: 'Frequently Asked Questions | Qiffie Technologies LLC',
    headline: 'Answers on engagements, engineering, SEO, and paid acquisition.',
    desc: 'Common questions about working with Qiffie Technologies LLC, migration workflows, admin CMS capabilities, and international delivery.',
    path: '/faqs',
  },
  glossary: {
    title: 'Digital Engineering & SEO Glossary | Qiffie Technologies LLC',
    headline: 'Clear definitions for web engineering, SEO, paid media, and Shopping feeds.',
    desc: 'Reference glossary explaining Core Web Vitals, canonical URLs, XML sitemap indexes, JSON-LD, Performance Max, and Merchant Center terms.',
    path: '/glossary',
  },
  'knowledge-center': {
    title: 'Knowledge Center | Qiffie Technologies LLC',
    headline: 'Central reference hub across guides, FAQs, and technical terminology.',
    desc: 'Search guides, technical definitions, and frequently asked questions across Qiffie Technologies LLC disciplines.',
    path: '/knowledge-center',
  },
  news: {
    title: 'Company News & Updates | Qiffie Technologies LLC',
    headline: 'Announcements, platform updates, and company milestones.',
    desc: 'Latest updates from Qiffie Technologies LLC including website architecture upgrades, Qiffie SaaS releases, and service expansions.',
    path: '/news',
  },
};

export const ResourcesHubPage: React.FC<ResourcesHubPageProps> = ({ view, onNavigate }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    getBlogPosts().then(setPosts).catch(() => {});
    getPortfolioProjects().then(setProjects).catch(() => {});
  }, []);

  const meta = META_BY_VIEW[view];
  const q = filterText.trim().toLowerCase();

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    ...(view === 'resources'
      ? [{ name: 'Resources', path: '/resources' }]
      : [
          { name: 'Resources', path: '/resources' },
          { name: RESOURCE_TABS.find((t) => t.view === view)?.label || 'Resources', path: meta.path },
        ]),
  ];

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={meta.title}
        description={meta.desc}
        canonicalUrl={`${COMPANY_META.website}${meta.path}`}
        breadcrumbs={breadcrumbs}
        faqSchema={view === 'faqs' ? GLOBAL_FAQS : undefined}
      />

      {/* Tabs Bar */}
      <div className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 h-12 text-xs font-semibold overflow-x-auto whitespace-nowrap">
          {RESOURCE_TABS.map((tab) => (
            <a
              key={tab.path}
              href={tab.path}
              onClick={(e) => go(e, tab.path)}
              className={`h-full inline-flex items-center border-b-2 transition-colors ${
                view === tab.view
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </div>

      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 space-y-6">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Resources
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
              {meta.headline}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">{meta.desc}</p>
          </div>
          {(view === 'glossary' || view === 'knowledge-center' || view === 'faqs') && (
            <div className="relative max-w-md pt-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 mt-1" />
              <input
                type="search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter entries..."
                aria-label="Filter resource entries"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-[#F7F8FA] focus:bg-white text-sm focus:outline-none focus:border-blue-700"
              />
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-22 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {(view === 'resources' || view === 'articles') && (
            <div className="space-y-8">
              <div className="flex items-end justify-between border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                  Published Articles
                </h2>
                <a href="/blog" onClick={(e) => go(e, '/blog')} className="text-sm font-semibold text-blue-700">
                  Full Blog →
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <a
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    onClick={(e) => go(e, `/blog/${post.slug}`)}
                    className="group rounded-xl border border-slate-200 bg-white hover:border-blue-300 p-6 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="text-xs text-slate-500">
                        {post.category} · {post.publishedDate}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0A0F1C] group-hover:text-blue-700">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {(view === 'resources' || view === 'guides' || view === 'knowledge-center') && (
            <div className="space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                Operational Guides
              </h2>
              <div className="space-y-6">
                {RESOURCE_GUIDES.filter(
                  (g) => !q || g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q)
                ).map((guide) => (
                  <article
                    key={guide.slug}
                    className="rounded-xl border border-slate-200 bg-white p-8 space-y-6"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-2 max-w-3xl">
                        <div className="text-xs text-slate-500">
                          {guide.category} · {guide.readingTime}
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#0A0F1C]">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{guide.summary}</p>
                      </div>
                      <a
                        href={guide.relatedServicePath}
                        onClick={(e) => go(e, guide.relatedServicePath)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 whitespace-nowrap shrink-0"
                      >
                        {guide.relatedServiceLabel}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                      {guide.sections.map((sec) => (
                        <div key={sec.heading} className="space-y-2">
                          <h4 className="text-sm font-bold text-[#0A0F1C]">{sec.heading}</h4>
                          <p className="text-sm text-slate-600 leading-relaxed">{sec.content}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {(view === 'resources' || view === 'case-studies') && (
            <div className="space-y-8">
              <div className="flex items-end justify-between border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                  Selected Work & Case Studies
                </h2>
                <a href="/portfolio" onClick={(e) => go(e, '/portfolio')} className="text-sm font-semibold text-blue-700">
                  Portfolio Index →
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((proj) => (
                  <a
                    key={proj.id}
                    href={`/portfolio/${proj.slug}`}
                    onClick={(e) => go(e, `/portfolio/${proj.slug}`)}
                    className="group rounded-xl border border-slate-200 bg-white hover:border-blue-300 p-7 space-y-3 transition-colors"
                  >
                    <div className="text-xs text-slate-500">
                      {proj.industry} · {proj.client}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0A0F1C] group-hover:text-blue-700">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 pt-1">
                      Read overview
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {(view === 'glossary' || view === 'knowledge-center') && (
            <div className="space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                Technical Glossary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {GLOSSARY_TERMS.filter(
                  (item) =>
                    !q ||
                    item.term.toLowerCase().includes(q) ||
                    item.definition.toLowerCase().includes(q) ||
                    item.category.toLowerCase().includes(q)
                ).map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.category}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0A0F1C]">{item.term}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
                    </div>
                    <a
                      href={item.relatedPath}
                      onClick={(e) => go(e, item.relatedPath)}
                      className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      Related page →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(view === 'faqs' || view === 'knowledge-center') && (
            <div className="max-w-4xl space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white px-6">
                {GLOBAL_FAQS.filter(
                  (f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
                ).map((faq, idx) => (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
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
          )}

          {(view === 'resources' || view === 'news') && (
            <div className="space-y-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0F1C]">
                Company News & Announcements
              </h2>
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {COMPANY_NEWS.map((item) => (
                  <div
                    key={item.id}
                    className="p-7 flex flex-col md:flex-row md:items-start gap-4 md:gap-10"
                  >
                    <div className="md:w-44 shrink-0 text-xs text-slate-500 font-mono tabular-nums pt-1">
                      {item.date} · {item.category}
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                      {item.href && (
                        <a
                          href={item.href}
                          onClick={(e) => go(e, item.href!)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 pt-1"
                        >
                          Learn more
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
