import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight, 
  Sparkles, 
  Globe, 
  Smartphone, 
  Cpu, 
  Bot, 
  Palette, 
  TrendingUp, 
  RefreshCw,
  ShieldAlert,
  Layers
} from 'lucide-react';
import { Logo } from './Logo';
import { initialServices } from '../../lib/initialData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenInquiry,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const serviceIconMap: Record<string, any> = {
    'web-development': Globe,
    'app-development': Smartphone,
    'custom-software': Cpu,
    'ai-solutions': Sparkles,
    'ai-automation': Bot,
    'ui-ux-design': Palette,
    'seo': TrendingUp,
    'website-redesign': RefreshCw,
  };

  const navLinks = [
    { label: 'Services', isDropdown: true },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Work', path: '/portfolio' },
    { label: 'Process', path: '/process' },
    { label: 'Industries', path: '/industries' },
    { label: 'About', path: '/about' },
    { label: 'Insights', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/90 py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div onClick={() => onNavigate('/')} className="cursor-pointer">
          <Logo variant="horizontal" size="md" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {navLinks.map((item) => {
            if (item.isDropdown) {
              return (
                <div
                  key="services-dropdown"
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    onClick={() => onNavigate('/services')}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                      currentPath.startsWith('/services')
                        ? 'text-blue-600 bg-blue-50 font-semibold'
                        : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/80'
                    }`}
                  >
                    Services
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180 text-blue-600' : 'text-slate-500'
                      }`}
                    />
                  </button>

                  {/* Mega Dropdown Menu */}
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-2 w-[680px] bg-white/98 backdrop-blur-2xl border border-slate-200 rounded-2xl p-4 shadow-2xl shadow-slate-900/10 grid grid-cols-2 gap-2 z-50"
                      >
                        {initialServices.map((srv) => {
                          const IconComponent = serviceIconMap[srv.slug] || Layers;
                          return (
                            <div
                              key={srv.id}
                              onClick={() => {
                                onNavigate(`/services/${srv.slug}`);
                                setServicesOpen(false);
                              }}
                              className="group p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer flex gap-3.5 items-start"
                            >
                              <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 group-hover:border-blue-400 flex items-center justify-center text-blue-600 group-hover:scale-105 transition-all shrink-0">
                                <IconComponent className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-1.5">
                                  {srv.title}
                                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-blue-600" />
                                </div>
                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {srv.shortDescription}
                                </p>
                              </div>
                            </div>
                          );
                        })}

                        <div className="col-span-2 pt-3 mt-1 border-t border-slate-100 flex items-center justify-between px-2">
                          <span className="text-xs text-slate-500">
                            Looking for bespoke architecture or R&D?
                          </span>
                          <button
                            onClick={() => {
                              onNavigate('/services');
                              setServicesOpen(false);
                            }}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                          >
                            View All Capabilities <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path!)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  isActive
                    ? 'text-blue-600 bg-blue-50 font-semibold'
                    : 'text-slate-700 hover:text-blue-600 hover:bg-slate-100/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => onOpenInquiry()}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-600/20 hover:shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => onOpenInquiry()}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg shadow-sm"
          >
            Inquire
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-xl shadow-sm"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => {
                  onNavigate('/services');
                  setMobileMenuOpen(false);
                }}
                className="text-left text-base font-medium text-slate-800 py-2 border-b border-slate-100 flex items-center justify-between"
              >
                Services Directory
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </button>

              {navLinks.filter(n => !n.isDropdown).map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    onNavigate(item.path!);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-base font-medium py-2 border-b border-slate-100 ${
                    currentPath === item.path ? 'text-blue-600 font-bold' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    onOpenInquiry();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 text-center text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md"
                >
                  Start a Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
