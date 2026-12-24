import React, { useEffect, useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProjectInquiryModal } from './components/common/ProjectInquiryModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { EnterpriseServicePage } from './pages/EnterpriseServicePage';
import { ProductQiffiePage } from './pages/ProductQiffiePage';
import { CompanySubPage } from './pages/CompanySubPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { ResourcesHubPage } from './pages/ResourcesHubPage';
import { GetAQuotePage } from './pages/GetAQuotePage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { LegalPage } from './pages/LegalPages';
import { CustomCMSPage } from './pages/CustomCMSPage';
import { SitemapRobotsPage, SitemapDocType } from './pages/SitemapRobotsPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SERVICE_BY_SLUG } from './data/servicesCatalog';
import { COMPANY_PAGES, PRODUCT_PAGES } from './data/companyData';
import { DEFAULT_REDIRECTS } from './data/siteArchitecture';
import { getCustomPages, getRedirects } from './lib/firebase';
import { PageDocument, RedirectRule } from './types';

function normalizePath(raw: string): string {
  const clean = raw.split('?')[0].split('#')[0] || '/';
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function resolveRedirectTarget(path: string, rules: RedirectRule[]): string | null {
  let current = normalizePath(path);
  const visited = new Set<string>();
  let redirected = false;

  while (!visited.has(current)) {
    visited.add(current);
    const match = rules.find((r) => normalizePath(r.from) === current);
    if (!match) break;
    const target = normalizePath(match.to);
    if (target === current) break;
    current = target;
    redirected = true;
  }

  return redirected ? current : null;
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [redirects, setRedirects] = useState<RedirectRule[]>(DEFAULT_REDIRECTS);
  const [customPages, setCustomPages] = useState<PageDocument[]>([]);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryInitialService, setInquiryInitialService] = useState<string>('Website Development');

  useEffect(() => {
    const loadDynamicData = () => {
      getRedirects()
        .then((list) => {
          if (list && list.length > 0) setRedirects(list);
        })
        .catch(() => {});
      getCustomPages()
        .then((list) => setCustomPages(list || []))
        .catch(() => {});
    };

    loadDynamicData();

    const handlePopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const handleRedirectsUpdated = () => {
      getRedirects().then((list) => setRedirects(list)).catch(() => {});
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('qiffie_redirects_updated', handleRedirectsUpdated);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('qiffie_redirects_updated', handleRedirectsUpdated);
    };
  }, []);

  // Apply explicit 301/302 redirect rules without loops or chains
  useEffect(() => {
    const target = resolveRedirectTarget(currentPath, redirects);
    if (target && target !== currentPath) {
      window.history.replaceState({}, '', target);
      setCurrentPath(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentPath, redirects]);

  const navigate = (path: string) => {
    const normalized = normalizePath(path);
    const target = resolveRedirectTarget(normalized, redirects) || normalized;
    if (target !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInquiry = (service?: string) => {
    if (service) setInquiryInitialService(service);
    setIsInquiryOpen(true);
  };

  const isAdminRoute = currentPath === '/admin' || currentPath.startsWith('/admin/');

  const renderPage = () => {
    // 1. Admin Console
    if (isAdminRoute) {
      return <AdminPage onNavigate={navigate} />;
    }

    // 2. Technical SEO Sitemaps & Robots.txt
    const sitemapMap: Record<string, SitemapDocType> = {
      '/sitemap_index.xml': 'index',
      '/sitemap.xml': 'sitemap',
      '/sitemap-pages.xml': 'pages',
      '/sitemap-services.xml': 'services',
      '/sitemap-blog.xml': 'blog',
      '/sitemap-products.xml': 'products',
      '/sitemap-industries.xml': 'industries',
      '/sitemap-locations.xml': 'locations',
      '/robots.txt': 'robots',
    };
    if (sitemapMap[currentPath]) {
      return <SitemapRobotsPage type={sitemapMap[currentPath]} onNavigate={navigate} />;
    }

    // 3. Home
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} onOpenInquiry={openInquiry} />;
    }

    // 4. Company & About Architecture
    if (COMPANY_PAGES[currentPath]) {
      return <CompanySubPage currentPath={currentPath} onNavigate={navigate} />;
    }
    if (currentPath === '/contact') return <ContactPage onNavigate={navigate} />;
    if (currentPath === '/careers') return <CareersPage onNavigate={navigate} />;
    if (currentPath === '/get-a-quote') return <GetAQuotePage onNavigate={navigate} />;
    if (currentPath === '/solutions') return <SolutionsPage onNavigate={navigate} />;

    // 5. Services Directory & 30+ Dedicated Service Pages
    if (currentPath === '/services') return <ServicesPage onNavigate={navigate} />;
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = SERVICE_BY_SLUG[slug];
      if (service) {
        return (
          <EnterpriseServicePage
            service={service}
            onNavigate={navigate}
            onOpenInquiry={openInquiry}
          />
        );
      }
    }

    // 6. Products & Qiffie SaaS Sub-Pages
    if (PRODUCT_PAGES[currentPath]) {
      return <ProductQiffiePage currentPath={currentPath} onNavigate={navigate} />;
    }

    // 7. Industries Hub & Dedicated Sector Pages
    if (currentPath === '/industries') {
      return <IndustryDetailPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/industries/')) {
      const slug = currentPath.replace('/industries/', '');
      return <IndustryDetailPage slug={slug} onNavigate={navigate} />;
    }

    // 8. International Locations
    if (currentPath.startsWith('/locations/')) {
      const slug = currentPath.replace('/locations/', '');
      return <LocationDetailPage slug={slug} onNavigate={navigate} />;
    }

    // 9. Resources & Editorial Hubs
    if (currentPath === '/resources') return <ResourcesHubPage view="resources" onNavigate={navigate} />;
    if (currentPath === '/articles') return <ResourcesHubPage view="articles" onNavigate={navigate} />;
    if (currentPath === '/guides') return <ResourcesHubPage view="guides" onNavigate={navigate} />;
    if (currentPath === '/case-studies') return <ResourcesHubPage view="case-studies" onNavigate={navigate} />;
    if (currentPath === '/faqs') return <ResourcesHubPage view="faqs" onNavigate={navigate} />;
    if (currentPath === '/glossary') return <ResourcesHubPage view="glossary" onNavigate={navigate} />;
    if (currentPath === '/knowledge-center') return <ResourcesHubPage view="knowledge-center" onNavigate={navigate} />;
    if (currentPath === '/news') return <ResourcesHubPage view="news" onNavigate={navigate} />;

    // 10. Portfolio & Blog Detail Routes
    if (currentPath === '/portfolio') return <PortfolioPage onNavigate={navigate} />;
    if (currentPath.startsWith('/portfolio/')) {
      return (
        <PortfolioDetailPage
          slug={currentPath.replace('/portfolio/', '')}
          onNavigate={navigate}
          onOpenInquiry={openInquiry}
        />
      );
    }
    if (currentPath === '/blog') return <BlogPage onNavigate={navigate} />;
    if (currentPath.startsWith('/blog/')) {
      return (
        <BlogPostPage
          slug={currentPath.replace('/blog/', '')}
          onNavigate={navigate}
          onOpenInquiry={openInquiry}
        />
      );
    }

    // 11. Legal Pages
    if (currentPath === '/privacy-policy') return <LegalPage type="privacy" onNavigate={navigate} />;
    if (currentPath === '/terms-and-conditions') return <LegalPage type="terms" onNavigate={navigate} />;
    if (currentPath === '/cookie-policy') return <LegalPage type="cookies" onNavigate={navigate} />;
    if (currentPath === '/disclaimer') return <LegalPage type="disclaimer" onNavigate={navigate} />;

    // 12. Dynamic Custom CMS Pages (Page Builder)
    const slugNoSlash = currentPath.replace(/^\/+/, '');
    const customMatch = customPages.find((p) => p.slug === slugNoSlash);
    if (customMatch) {
      return <CustomCMSPage page={customMatch} onNavigate={navigate} />;
    }

    // 13. Not Found
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0F1C]">
      {!isAdminRoute && (
        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          onOpenInquiry={openInquiry}
        />
      )}

      <main className="flex-1">{renderPage()}</main>

      {!isAdminRoute && <Footer onNavigate={navigate} />}

      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        defaultService={inquiryInitialService}
      />
    </div>
  );
}

export default App;
