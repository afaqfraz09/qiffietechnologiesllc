import React, { useState } from 'react';
import { FileCode, Globe, Shield, ArrowLeft } from 'lucide-react';
import { initialServices, initialPortfolio, initialBlogPosts } from '../lib/initialData';
import { SEOHead } from '../components/common/SEOHead';

interface SitemapRobotsPageProps {
  mode: 'sitemap' | 'robots';
  onNavigate: (path: string) => void;
}

export const SitemapRobotsPage: React.FC<SitemapRobotsPageProps> = ({ mode, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'sitemap' | 'robots'>(mode);

  const baseUrl = 'https://qiffie.com';

  const staticUrls = [
    { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${baseUrl}/about`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${baseUrl}/services`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/solutions`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${baseUrl}/industries`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${baseUrl}/process`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${baseUrl}/portfolio`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/careers`, priority: '0.7', changefreq: 'weekly' },
    { loc: `${baseUrl}/blog`, priority: '0.9', changefreq: 'daily' },
    { loc: `${baseUrl}/contact`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${baseUrl}/privacy-policy`, priority: '0.3', changefreq: 'yearly' },
    { loc: `${baseUrl}/terms`, priority: '0.3', changefreq: 'yearly' },
    { loc: `${baseUrl}/cookie-policy`, priority: '0.3', changefreq: 'yearly' },
  ];

  const serviceUrls = initialServices.map(s => ({
    loc: `${baseUrl}/services/${s.slug}`,
    priority: '0.85',
    changefreq: 'weekly',
  }));

  const portfolioUrls = initialPortfolio.map(p => ({
    loc: `${baseUrl}/portfolio/${p.slug}`,
    priority: '0.85',
    changefreq: 'monthly',
  }));

  const blogUrls = initialBlogPosts.map(b => ({
    loc: `${baseUrl}/blog/${b.slug}`,
    priority: '0.80',
    changefreq: 'monthly',
  }));

  const allUrls = [...staticUrls, ...serviceUrls, ...portfolioUrls, ...blogUrls];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  const robotsTxt = `# Qiffie Technologies - Robots.txt
# Strict SEO and AI Agent Crawl Configuration

User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

# Sitemap declaration
Sitemap: ${baseUrl}/sitemap.xml
`;

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900 font-mono">
      <SEOHead
        title="XML Sitemap & Robots.txt | Qiffie Technologies"
        description="Search engine indexing files and crawling directives."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('/')}
            className="text-xs text-blue-600 hover:underline flex items-center gap-1.5 cursor-pointer font-sans font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Qiffie Flagship
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('sitemap')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'sitemap' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              sitemap.xml
            </button>
            <button
              onClick={() => setActiveTab('robots')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                activeTab === 'robots' ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              robots.txt
            </button>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm text-xs text-slate-700 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 text-slate-500 font-sans">
            <span className="font-semibold text-slate-800">{activeTab === 'sitemap' ? 'sitemap.xml (Standard Protocol 0.9)' : 'robots.txt (Crawl Directives)'}</span>
            <span className="text-emerald-600 font-mono font-medium">● 200 OK</span>
          </div>

          <pre className="overflow-x-auto text-slate-800 whitespace-pre leading-relaxed p-4 bg-slate-50 rounded-xl border border-slate-200">
            {activeTab === 'sitemap' ? sitemapXml : robotsTxt}
          </pre>
        </div>

      </div>
    </div>
  );
};
