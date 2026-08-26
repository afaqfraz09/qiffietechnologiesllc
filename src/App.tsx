import React, { useState, useEffect } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProjectInquiryModal } from './components/common/ProjectInquiryModal';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ProcessPage } from './pages/ProcessPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPages';
import { SitemapRobotsPage } from './pages/SitemapRobotsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    // Check hash or pathname
    const hash = window.location.hash.replace(/^#/, '');
    if (hash) return hash;
    return window.location.pathname || '/';
  });

  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryInitialService, setInquiryInitialService] = useState<string | undefined>(undefined);

  // Sync with browser history and hash navigation
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        setCurrentPath(hash);
      } else {
        setCurrentPath(window.location.pathname || '/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPath(path);
    window.history.pushState({}, '', path);
  };

  const handleOpenInquiry = (service?: string) => {
    setInquiryInitialService(service);
    setInquiryModalOpen(true);
  };

  // Route resolver
  const renderRoute = () => {
    const cleanPath = currentPath.split('?')[0].replace(/\/$/, '') || '/';

    if (cleanPath === '/') {
      return <HomePage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/about') {
      return <AboutPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/services') {
      return <ServicesPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath.startsWith('/services/')) {
      const slug = cleanPath.replace('/services/', '');
      return <ServiceDetailPage slug={slug} onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/solutions') {
      return <SolutionsPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/industries') {
      return <IndustriesPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/process') {
      return <ProcessPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/portfolio') {
      return <PortfolioPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath.startsWith('/portfolio/')) {
      const slug = cleanPath.replace('/portfolio/', '');
      return <PortfolioDetailPage slug={slug} onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/careers') {
      return <CareersPage onNavigate={navigate} />;
    }

    if (cleanPath === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }

    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      return <BlogPostPage slug={slug} onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (cleanPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }

    if (cleanPath === '/admin') {
      return <AdminPage onNavigate={navigate} />;
    }

    if (cleanPath === '/privacy-policy') {
      return <LegalPage type="privacy" onNavigate={navigate} />;
    }

    if (cleanPath === '/terms') {
      return <LegalPage type="terms" onNavigate={navigate} />;
    }

    if (cleanPath === '/cookie-policy') {
      return <LegalPage type="cookies" onNavigate={navigate} />;
    }

    if (cleanPath === '/sitemap.xml') {
      return <SitemapRobotsPage mode="sitemap" onNavigate={navigate} />;
    }

    if (cleanPath === '/robots.txt') {
      return <SitemapRobotsPage mode="robots" onNavigate={navigate} />;
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Top Fixed Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderRoute()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigate}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Project Inquiry Modal */}
      <ProjectInquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialService={inquiryInitialService}
      />
    </div>
  );
}
