import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { MEGA_MENUS } from '../../data/siteArchitecture';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenInquiry?: (service?: string) => void;
}

type MenuKey = keyof typeof MEGA_MENUS;
const MENU_KEYS: MenuKey[] = ['services', 'industries', 'products', 'resources', 'company'];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey | null>('services');
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [currentPath]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = (key: MenuKey) => {
    clearCloseTimer();
    setActiveMenu(key);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 160);
  };

  const navigateTo = (path: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const isMenuActive = (key: MenuKey) => {
    if (key === 'services') return currentPath.startsWith('/services');
    if (key === 'industries') return currentPath.startsWith('/industries');
    if (key === 'products') return currentPath.startsWith('/products');
    if (key === 'resources') {
      return ['/resources', '/blog', '/articles', '/guides', '/case-studies', '/portfolio', '/faqs', '/glossary', '/knowledge-center', '/news'].some((p) =>
        currentPath.startsWith(p)
      );
    }
    if (key === 'company') {
      return ['/about', '/contact', '/careers', '/locations'].some((p) => currentPath.startsWith(p));
    }
    return false;
  };

  const activeData = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <header
      ref={navRef}
      onMouseLeave={handleLeave}
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled || activeMenu
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90'
          : 'bg-white border-b border-slate-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/');
          }}
          className="shrink-0 flex items-center focus:outline-none"
          aria-label="Qiffie Technologies LLC Home"
        >
          <Logo size="sm" />
        </a>

        {/* Zone 2: Primary Desktop Navigation (5 concise items) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {MENU_KEYS.map((key) => {
            const item = MEGA_MENUS[key];
            const open = activeMenu === key;
            const current = isMenuActive(key);
            return (
              <button
                key={key}
                type="button"
                onMouseEnter={() => handleEnter(key)}
                onClick={() => setActiveMenu(open ? null : key)}
                aria-expanded={open}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${
                  open || current
                    ? 'text-blue-700 bg-slate-50'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    open ? 'rotate-180 text-blue-700' : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/get-a-quote"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/get-a-quote');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
          >
            Get a Quote
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      <AnimatePresence>
        {activeData && activeMenu && (
          <motion.div
            key={activeMenu}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onMouseEnter={clearCloseTimer}
            className="hidden lg:block absolute left-0 right-0 top-[72px] bg-white border-b border-slate-200 shadow-[0_20px_50px_-20px_rgba(10,15,28,0.12)]"
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Link Groups */}
                <div
                  className={`${
                    activeData.groups.length === 1
                      ? 'col-span-8'
                      : activeData.groups.length === 2
                      ? 'col-span-8 grid grid-cols-2 gap-8'
                      : 'col-span-9 grid grid-cols-3 gap-7'
                  }`}
                >
                  {activeData.groups.map((group) => (
                    <div key={group.heading}>
                      <div className="pb-3 mb-3 border-b border-slate-100">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                          {group.heading}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {group.description}
                        </p>
                      </div>
                      <ul
                        className={`${
                          activeData.groups.length === 1
                            ? 'grid grid-cols-2 gap-x-6 gap-y-1'
                            : 'space-y-0.5'
                        }`}
                      >
                        {group.links.map((link) => (
                          <li key={link.path}>
                            <a
                              href={link.path}
                              onClick={(e) => {
                                e.preventDefault();
                                navigateTo(link.path);
                              }}
                              className="block rounded-lg px-2.5 py-2 -mx-2.5 hover:bg-[#F7F8FA] transition-colors group"
                            >
                              <div className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors">
                                {link.label}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {link.description}
                              </div>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Featured Column */}
                <div
                  className={`${
                    activeData.groups.length === 3 ? 'col-span-3' : 'col-span-4'
                  } flex flex-col justify-between rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-6`}
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-blue-700">
                      {activeData.featured.eyebrow}
                    </div>
                    <div className="text-lg font-display font-bold text-slate-950 mt-2">
                      {activeData.featured.title}
                    </div>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {activeData.featured.description}
                    </p>
                  </div>
                  <div className="pt-6 space-y-3">
                    <a
                      href={activeData.featured.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(activeData.featured.path);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                    >
                      {activeData.featured.cta}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <div className="pt-3 border-t border-slate-200/80">
                      <a
                        href={activeData.overviewPath}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(activeData.overviewPath);
                        }}
                        className="text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors"
                      >
                        {activeData.overviewTitle} →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-y-auto max-h-[calc(100vh-72px)] bg-white border-t border-slate-200"
          >
            <div className="px-6 py-4 space-y-1">
              {MENU_KEYS.map((key) => {
                const item = MEGA_MENUS[key];
                const expanded = mobileExpanded === key;
                return (
                  <div key={key} className="border-b border-slate-100 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : key)}
                      className="w-full py-3.5 flex items-center justify-between text-left text-base font-medium text-slate-900"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${
                          expanded ? 'rotate-180 text-blue-700' : ''
                        }`}
                      />
                    </button>
                    {expanded && (
                      <div className="pb-4 space-y-4">
                        <a
                          href={item.overviewPath}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(item.overviewPath);
                          }}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700"
                        >
                          {item.overviewTitle}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        {item.groups.map((group) => (
                          <div key={group.heading} className="space-y-1.5">
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              {group.heading}
                            </div>
                            <div className="grid grid-cols-1 gap-1 pl-2 border-l border-slate-200">
                              {group.links.map((link) => (
                                <a
                                  key={link.path}
                                  href={link.path}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    navigateTo(link.path);
                                  }}
                                  className="py-1.5 text-sm text-slate-700 hover:text-blue-700"
                                >
                                  {link.label}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 pb-2 flex flex-col gap-2.5">
                <a
                  href="/get-a-quote"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/get-a-quote');
                  }}
                  className="w-full py-3 rounded-lg bg-[#0A0F1C] text-white text-center text-sm font-medium"
                >
                  Get a Quote
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                  className="w-full py-3 rounded-lg border border-slate-200 text-slate-800 text-center text-sm font-medium"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
