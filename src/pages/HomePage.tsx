import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, Search, BarChart3, ShoppingBag, ShieldCheck, Globe } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { MEDIA } from '../lib/mediaAssets';
import { COMPANY_META } from '../data/siteArchitecture';
import { getBlogPosts, getPortfolioProjects } from '../lib/firebase';
import { BlogPost, PortfolioProject } from '../types';
import { INDUSTRIES_DATA } from '../data/industriesLocationsData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry?: (service?: string) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Web & Application Engineering',
    description:
      'Custom corporate websites, e-commerce platforms, web applications, SaaS architectures, WordPress systems, redesigns, and Core Web Vitals optimization.',
    href: '/services/website-development',
    links: [
      { label: 'Website Development', path: '/services/website-development' },
      { label: 'E-commerce Development', path: '/services/ecommerce-development' },
      { label: 'SaaS Development', path: '/services/saas-development' },
      { label: 'Website Redesign', path: '/services/website-redesign' },
    ],
    icon: Layers,
  },
  {
    index: '02',
    title: 'Technical & Strategic SEO',
    description:
      'Crawlable multi-page site architecture, segmented sitemaps, schema graphs, local and international SEO, e-commerce taxonomy, and diagnostic audits.',
    href: '/services/seo',
    links: [
      { label: 'Technical SEO', path: '/services/technical-seo' },
      { label: 'Local SEO', path: '/services/local-seo' },
      { label: 'E-commerce SEO', path: '/services/ecommerce-seo' },
      { label: 'SEO Audit', path: '/services/seo-audit' },
    ],
    icon: Search,
  },
  {
    index: '03',
    title: 'Google Ads & Meta Ads',
    description:
      'Disciplined commercial acquisition across Google Search, Display, YouTube, Performance Max, Facebook, and Instagram mapped to dedicated landing pages.',
    href: '/services/google-ads',
    links: [
      { label: 'Google Search Ads', path: '/services/google-search-ads' },
      { label: 'Performance Max', path: '/services/performance-max' },
      { label: 'Meta Ads', path: '/services/meta-ads' },
      { label: 'Instagram Ads', path: '/services/instagram-ads' },
    ],
    icon: BarChart3,
  },
  {
    index: '04',
    title: 'Google Merchant Center',
    description:
      'Compliant account setup, storefront policy alignment, misrepresentation suspension recovery, Shopping ads management, and product feed optimization.',
    href: '/services/google-merchant-center',
    links: [
      { label: 'Merchant Center Setup', path: '/services/merchant-center-setup' },
      { label: 'Suspension Recovery', path: '/services/merchant-center-suspension' },
      { label: 'Google Shopping Ads', path: '/services/google-shopping-ads' },
      { label: 'Feed Optimization', path: '/services/product-feed-optimization' },
    ],
    icon: ShoppingBag,
  },
];

const ADVANTAGES = [
  {
    title: 'Architecture Before Visuals',
    detail:
      'Every engagement starts with a complete route map, URL preservation strategy, heading hierarchy, and technical requirements before design begins.',
    icon: ShieldCheck,
  },
  {
    title: 'Dedicated Service Depth',
    detail:
      'Instead of flattening capabilities onto one crowded page, we engineer focused pages built around real buyer questions and clean internal linking.',
    icon: Layers,
  },
  {
    title: 'Engineering & Growth Aligned',
    detail:
      'Because our team handles web code, technical SEO, paid media, and Merchant Center together, landing pages and ad accounts reinforce each other.',
    icon: Globe,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    getPortfolioProjects().then((data) => setProjects(data.slice(0, 3))).catch(() => {});
    getBlogPosts().then((data) => setPosts(data.slice(0, 3))).catch(() => {});
  }, []);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title="Qiffie Technologies LLC | Enterprise Web Engineering, SEO, Paid Media & SaaS"
        description={COMPANY_META.description}
        canonicalUrl={`${COMPANY_META.website}/`}
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />

      {/* 1. Split Editorial Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                {COMPANY_META.legalName}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0A0F1C] [text-wrap:balance]">
                Enterprise web engineering, search authority, and durable growth systems.
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                We partner with ambitious companies across the USA, UK, Canada, and Australia to
                build fast digital platforms, execute technical SEO, operate Google and Meta
                advertising, and resolve Merchant Center infrastructure.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/get-a-quote"
                  onClick={(e) => go(e, '/get-a-quote')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  Start a Project Scope
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/services"
                  onClick={(e) => go(e, '/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 hover:border-slate-900 text-slate-900 text-sm font-semibold transition-colors"
                >
                  Explore All Services
                </a>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>Web & SaaS Engineering</span>
                <span>·</span>
                <span>Technical SEO</span>
                <span>·</span>
                <span>Google & Meta Ads</span>
                <span>·</span>
                <span>Merchant Center</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F8FA] shadow-[0_24px_60px_-24px_rgba(10,15,28,0.18)]">
                <img
                  src={MEDIA.heroArchitecture}
                  alt="Modern architectural technology environment representing Qiffie Technologies LLC digital engineering"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Brief Company Positioning */}
      <section className="py-16 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Company Positioning
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0F1C] mt-3">
                Built as a structured digital partner, not a template shop.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-lg text-slate-700 leading-relaxed">
                Founded by {COMPANY_META.founder}, {COMPANY_META.legalName} brings software
                engineering discipline to marketing websites, organic search programs, paid
                acquisition accounts, and e-commerce product feeds. Every discipline lives on its
                own dedicated page and operates under clear documentation.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-semibold">
                <a
                  href="/about"
                  onClick={(e) => go(e, '/about')}
                  className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-800 transition-colors"
                >
                  About Qiffie Technologies
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/about/founder"
                  onClick={(e) => go(e, '/about/founder')}
                  className="inline-flex items-center gap-1.5 text-slate-800 hover:text-blue-700 transition-colors"
                >
                  Founder Profile — {COMPANY_META.founder}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selected Service Pillars */}
      <section className="py-20 md:py-28 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-200">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Core Practices
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C] mt-3">
                Four specialized disciplines, 30+ dedicated service pages.
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0F1C] hover:text-blue-700 whitespace-nowrap shrink-0 transition-colors"
            >
              View complete directory
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="divide-y divide-slate-200">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.index}
                  className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-3 text-slate-500">
                      <span className="font-mono text-xs tabular-nums">{pillar.index}</span>
                      <Icon className="w-4 h-4 text-blue-700" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0A0F1C]">
                      <a
                        href={pillar.href}
                        onClick={(e) => go(e, pillar.href)}
                        className="hover:text-blue-700 transition-colors"
                      >
                        {pillar.title}
                      </a>
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-1">
                    {pillar.links.map((link) => (
                      <a
                        key={link.path}
                        href={link.path}
                        onClick={(e) => go(e, link.path)}
                        className="group flex items-center justify-between py-2 border-b border-slate-100 text-sm font-medium text-slate-800 hover:text-blue-700 hover:border-blue-200 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all" />
                      </a>
                    ))}
                  </div>

                  <div className="lg:col-span-2 lg:text-right pt-1">
                    <a
                      href={pillar.href}
                      onClick={(e) => go(e, pillar.href)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                    >
                      Overview
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Qiffie SaaS Product */}
      <section className="py-20 md:py-28 bg-[#0A0F1C] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
                Featured Product
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Qiffie — Unified digital operations, CMS, and search governance.
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Engineered internally from the workflows behind modern websites, technical SEO
                audits, lead pipelines, and editorial governance. Explore features, how it works,
                and our public product roadmap.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/products/qiffie"
                  onClick={(e) => go(e, '/products/qiffie')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                >
                  Explore Qiffie Platform
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/products/qiffie/roadmap"
                  onClick={(e) => go(e, '/products/qiffie/roadmap')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-medium transition-colors"
                >
                  View Roadmap
                </a>
              </div>
              <div className="pt-4 grid grid-cols-2 gap-4 text-xs text-slate-400 border-t border-slate-800">
                <a href="/products/qiffie/features" onClick={(e) => go(e, '/products/qiffie/features')} className="hover:text-white transition-colors">
                  Platform Features →
                </a>
                <a href="/products/qiffie/how-it-works" onClick={(e) => go(e, '/products/qiffie/how-it-works')} className="hover:text-white transition-colors">
                  How It Works →
                </a>
                <a href="/products/qiffie/faq" onClick={(e) => go(e, '/products/qiffie/faq')} className="hover:text-white transition-colors">
                  Product FAQ →
                </a>
                <a href="/products/qiffie/updates" onClick={(e) => go(e, '/products/qiffie/updates')} className="hover:text-white transition-colors">
                  Release Updates →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                <img
                  src={MEDIA.saasPlatform}
                  alt="Qiffie SaaS platform product interface preview"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Selected Projects */}
      {projects.length > 0 && (
        <section className="py-20 md:py-28 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                  Selected Work
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C] mt-3">
                  Representative engineering and platform architectures.
                </h2>
              </div>
              <a
                href="/portfolio"
                onClick={(e) => go(e, '/portfolio')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0F1C] hover:text-blue-700 whitespace-nowrap shrink-0"
              >
                Full portfolio
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={`/portfolio/${project.slug}`}
                  onClick={(e) => go(e, `/portfolio/${project.slug}`)}
                  className="group flex flex-col border-t border-slate-200 pt-6"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F7F8FA] mb-5">
                    {project.heroImage ? (
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-slate-400">
                        {project.industry}
                      </div>
                    )}
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    {project.industry} · {project.client}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A0F1C] mt-2 group-hover:text-blue-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Company Advantages & Industries Strip */}
      <section className="py-20 md:py-24 bg-[#F7F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="space-y-3">
                  <Icon className="w-5 h-5 text-blue-700" />
                  <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Industry Practices
              </div>
              <a
                href="/industries"
                onClick={(e) => go(e, '/industries')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Explore all industries →
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INDUSTRIES_DATA.map((ind) => (
                <a
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  onClick={(e) => go(e, `/industries/${ind.slug}`)}
                  className="px-4 py-3 rounded-lg bg-white border border-slate-200 hover:border-blue-300 text-sm font-medium text-slate-800 hover:text-blue-700 transition-colors"
                >
                  {ind.name.split('&')[0].trim()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Featured Insights */}
      {posts.length > 0 && (
        <section className="py-20 md:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                  Insights & Research
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C] mt-3">
                  Technical articles from our engineering & growth teams.
                </h2>
              </div>
              <a
                href="/blog"
                onClick={(e) => go(e, '/blog')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A0F1C] hover:text-blue-700 whitespace-nowrap shrink-0"
              >
                All insights
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  onClick={(e) => go(e, `/blog/${post.slug}`)}
                  className="group border-t border-slate-200 pt-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-slate-500">
                      {post.category} · {post.publishedDate}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0A0F1C] mt-2 group-hover:text-blue-700 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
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
        </section>
      )}

      {/* 8. Closing CTA */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-10 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Start a Conversation
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1C] [text-wrap:balance]">
                Planning a redesign, new platform, SEO migration, or paid growth overhaul?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Share your goals and current website URL. We respond with a structured technical
                and commercial perspective from {COMPANY_META.email}.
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
                Contact Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
