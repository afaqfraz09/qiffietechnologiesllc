import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  COMPANY_META,
  STATIC_SITEMAP_PAGES,
  PRODUCT_SITEMAP_PAGES,
  INDUSTRY_SITEMAP_PAGES,
  LOCATION_SITEMAP_PAGES,
} from '../data/siteArchitecture';
import { SERVICE_SITEMAP_PAGES } from '../data/servicesCatalog';
import { getBlogPosts, getCustomPages, getPortfolioProjects, getSEOSettings } from '../lib/firebase';
import { BlogPost, PageDocument, PortfolioProject, SEOSettings } from '../types';

export type SitemapDocType =
  | 'index'
  | 'sitemap'
  | 'pages'
  | 'services'
  | 'blog'
  | 'products'
  | 'industries'
  | 'locations'
  | 'robots';

interface SitemapRobotsPageProps {
  type: SitemapDocType;
  onNavigate: (path: string) => void;
}

const DOC_TABS: { type: SitemapDocType; label: string; path: string }[] = [
  { type: 'index', label: 'sitemap_index.xml', path: '/sitemap_index.xml' },
  { type: 'sitemap', label: 'sitemap.xml', path: '/sitemap.xml' },
  { type: 'pages', label: 'sitemap-pages.xml', path: '/sitemap-pages.xml' },
  { type: 'services', label: 'sitemap-services.xml', path: '/sitemap-services.xml' },
  { type: 'blog', label: 'sitemap-blog.xml', path: '/sitemap-blog.xml' },
  { type: 'products', label: 'sitemap-products.xml', path: '/sitemap-products.xml' },
  { type: 'industries', label: 'sitemap-industries.xml', path: '/sitemap-industries.xml' },
  { type: 'locations', label: 'sitemap-locations.xml', path: '/sitemap-locations.xml' },
  { type: 'robots', label: 'robots.txt', path: '/robots.txt' },
];

function buildUrlSet(entries: { loc: string; lastmod: string; priority?: string }[]): string {
  const rows = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>${e.priority ? `\n    <priority>${e.priority}</priority>` : ''}
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>`;
}

export const SitemapRobotsPage: React.FC<SitemapRobotsPageProps> = ({ type, onNavigate }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [customPages, setCustomPages] = useState<PageDocument[]>([]);
  const [seo, setSeo] = useState<SEOSettings | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getBlogPosts().then(setPosts).catch(() => {});
    getPortfolioProjects().then(setProjects).catch(() => {});
    getCustomPages().then(setCustomPages).catch(() => {});
    getSEOSettings().then(setSeo).catch(() => {});
  }, []);

  const base = (seo?.siteUrl || COMPANY_META.website).replace(/\/$/, '');
  const today = COMPANY_META.lastContentUpdate;

  const content = useMemo(() => {
    const pagesEntries = [
      ...STATIC_SITEMAP_PAGES.map((p) => ({
        loc: `${base}${p === '/' ? '' : p}`,
        lastmod: today,
        priority: p === '/' ? '1.0' : '0.8',
      })),
      ...customPages
        .filter((p) => p.isPublished && p.status !== 'draft' && !p.noIndex && p.includeInSitemap !== false)
        .map((p) => ({
          loc: `${base}/${p.slug.replace(/^\//, '')}`,
          lastmod: p.lastUpdated || today,
          priority: '0.7',
        })),
    ];

    const serviceEntries = [
      { loc: `${base}/services`, lastmod: today, priority: '0.9' },
      ...SERVICE_SITEMAP_PAGES.map((path) => ({
        loc: `${base}${path}`,
        lastmod: today,
        priority: '0.8',
      })),
    ];

    const blogEntries = [
      ...posts
        .filter((b) => b.isPublished !== false)
        .map((b) => ({
          loc: `${base}/blog/${b.slug}`,
          lastmod: b.updatedDate || b.publishedDate || today,
          priority: '0.7',
        })),
      ...projects
        .filter((p) => p.isPublished !== false)
        .map((p) => ({
          loc: `${base}/portfolio/${p.slug}`,
          lastmod: p.publishedDate || today,
          priority: '0.7',
        })),
    ];

    const productEntries = PRODUCT_SITEMAP_PAGES.map((p) => ({
      loc: `${base}${p}`,
      lastmod: today,
      priority: '0.8',
    }));

    const industryEntries = INDUSTRY_SITEMAP_PAGES.map((p) => ({
      loc: `${base}${p}`,
      lastmod: today,
      priority: '0.75',
    }));

    const locationEntries = LOCATION_SITEMAP_PAGES.map((p) => ({
      loc: `${base}${p}`,
      lastmod: today,
      priority: '0.75',
    }));

    if (type === 'robots') {
      if (seo?.indexingEnabled === false) {
        return `User-agent: *\nDisallow: /\n`;
      }
      return (
        seo?.robotsTxt ||
        `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${base}/sitemap_index.xml\nSitemap: ${base}/sitemap.xml\n`
      );
    }

    if (type === 'index') {
      const children = [
        { loc: `${base}/sitemap-pages.xml`, lastmod: today },
        { loc: `${base}/sitemap-services.xml`, lastmod: today },
        { loc: `${base}/sitemap-blog.xml`, lastmod: blogEntries[0]?.lastmod || today },
        { loc: `${base}/sitemap-products.xml`, lastmod: today },
        { loc: `${base}/sitemap-industries.xml`, lastmod: today },
        { loc: `${base}/sitemap-locations.xml`, lastmod: today },
      ];
      return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children
        .map(
          (c) => `  <sitemap>\n    <loc>${c.loc}</loc>\n    <lastmod>${c.lastmod}</lastmod>\n  </sitemap>`
        )
        .join('\n')}\n</sitemapindex>`;
    }

    if (type === 'pages') return buildUrlSet(pagesEntries);
    if (type === 'services') return buildUrlSet(serviceEntries);
    if (type === 'blog') return buildUrlSet(blogEntries);
    if (type === 'products') return buildUrlSet(productEntries);
    if (type === 'industries') return buildUrlSet(industryEntries);
    if (type === 'locations') return buildUrlSet(locationEntries);

    // Combined /sitemap.xml
    const combined = [
      ...pagesEntries,
      ...serviceEntries,
      ...productEntries,
      ...industryEntries,
      ...locationEntries,
      ...blogEntries,
    ];
    return buildUrlSet(combined);
  }, [base, posts, projects, customPages, seo, today, type]);

  const currentTab = DOC_TABS.find((t) => t.type === type) || DOC_TABS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(content).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([content], {
      type: type === 'robots' ? 'text/plain;charset=utf-8' : 'application/xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentTab.label;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: currentTab.label, path: currentTab.path },
  ];

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={`${currentTab.label} | ${COMPANY_META.legalName}`}
        description={`Live CMS-connected ${currentTab.label} generated from published, canonical, indexable URLs on qiffie.com.`}
        canonicalUrl={`${base}${currentTab.path}`}
        noIndex={true}
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-5">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
                Technical SEO Output
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0A0F1C] mt-2 font-mono">
                {currentTab.label}
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Generated dynamically from canonical, published, indexable routes only. Admin,
                draft, noindex, and redirected legacy URLs are excluded.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:border-slate-900"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {DOC_TABS.map((tab) => (
              <a
                key={tab.path}
                href={tab.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tab.path);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                  tab.type === type
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <pre className="p-6 rounded-xl border border-slate-200 bg-[#F7F8FA] text-xs font-mono text-slate-800 overflow-x-auto leading-relaxed">
            {content}
          </pre>
        </div>
      </section>
    </div>
  );
};
