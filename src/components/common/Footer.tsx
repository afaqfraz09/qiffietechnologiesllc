import React, { useState } from 'react';
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle, 
  Linkedin, 
  Twitter, 
  Github, 
  Instagram, 
  Youtube,
  Facebook,
  Globe,
  Send
} from 'lucide-react';
import { Logo } from './Logo';
import { submitNewsletter } from '../../lib/firebase';
import { useCompanySettings } from '../../hooks/useCompanySettings';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry }) => {
  const { settings } = useCompanySettings();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const renderSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'twitter':
      case 'x':
        return <Twitter className="w-4 h-4" />;
      case 'github':
        return <Github className="w-4 h-4" />;
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'youtube':
        return <Youtube className="w-4 h-4" />;
      case 'facebook':
        return <Facebook className="w-4 h-4" />;
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  const enabledSocials = (settings.socialLinks || []).filter(s => s.isEnabled && s.url);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('loading');
    try {
      const res = await submitNewsletter(email);
      setStatus('success');
      setMsg(res.message);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMsg('Failed to subscribe. Please try again.');
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-sm relative overflow-hidden">
      {/* Pre-Footer Action Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-600/10">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-semibold text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Accepting Select Q3/Q4 Enterprise Engagements
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Ready to engineer your next technological advantage?
            </h3>
            <p className="text-blue-100 text-sm sm:text-base">
              Partner with senior architects and dedicated product squads who treat your technical benchmarks as mission-critical.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0 w-full lg:w-auto">
            <button
              onClick={() => onOpenInquiry()}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-blue-700 font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Schedule Architecture Call</span>
              <ArrowRight className="w-4 h-4 text-blue-700" />
            </button>
            <button
              onClick={() => onNavigate('/portfolio')}
              className="w-full sm:w-auto px-6 py-4 bg-blue-800/80 hover:bg-blue-800 text-white font-medium rounded-xl text-sm border border-blue-400/40 transition-colors flex items-center justify-center cursor-pointer"
            >
              Explore Case Studies
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-5">
          <div onClick={() => onNavigate('/')} className="cursor-pointer">
            <Logo variant="horizontal" size="md" />
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
            {settings.description || 'Qiffie Technologies designs and engineers high-performance web applications, cloud infrastructure, AI systems, and digital experiences for ambitious enterprises.'}
          </p>

          <div className="space-y-2 text-xs text-slate-700">
            {settings.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-blue-600 transition-colors font-medium">
                  {settings.email}
                </a>
              </div>
            )}
            {settings.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`} className="hover:text-blue-600 transition-colors font-medium">
                  {settings.phone}
                </a>
              </div>
            )}
            {settings.address && (
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
            )}
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            All Cloud Systems Operational (99.99% SLA)
          </div>
        </div>

        {/* Services Column */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900">
            Services
          </h4>
          <ul className="space-y-2 text-xs text-slate-600">
            <li>
              <button onClick={() => onNavigate('/services/web-development')} className="hover:text-blue-600 transition-colors">
                Web Development
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/app-development')} className="hover:text-blue-600 transition-colors">
                Mobile Applications
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/custom-software')} className="hover:text-blue-600 transition-colors">
                Custom Software
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/ai-solutions')} className="hover:text-blue-600 transition-colors">
                AI & Machine Learning
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/ai-automation')} className="hover:text-blue-600 transition-colors">
                AI Agents & Workflows
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/ui-ux-design')} className="hover:text-blue-600 transition-colors">
                UI/UX & Design Systems
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/seo')} className="hover:text-blue-600 transition-colors">
                Technical SEO & Growth
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/services/website-redesign')} className="hover:text-blue-600 transition-colors">
                Website Redesign & Rebuild
              </button>
            </li>
          </ul>
        </div>

        {/* Solutions & Industries */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900">
            Solutions & Sectors
          </h4>
          <ul className="space-y-2 text-xs text-slate-600">
            <li>
              <button onClick={() => onNavigate('/solutions')} className="hover:text-blue-600 transition-colors">
                Dedicated Product Squads
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/solutions')} className="hover:text-blue-600 transition-colors">
                Turnkey Product Delivery
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/industries')} className="hover:text-blue-600 transition-colors">
                Fintech & Trading
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/industries')} className="hover:text-blue-600 transition-colors">
                Healthcare & Life Sciences
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/industries')} className="hover:text-blue-600 transition-colors">
                Logistics & Supply Chain
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/industries')} className="hover:text-blue-600 transition-colors">
                Enterprise B2B SaaS
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/process')} className="hover:text-blue-600 transition-colors">
                Engineering Lifecycle
              </button>
            </li>
          </ul>
        </div>

        {/* Company & Resources */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900">
            Company
          </h4>
          <ul className="space-y-2 text-xs text-slate-600">
            <li>
              <button onClick={() => onNavigate('/about')} className="hover:text-blue-600 transition-colors">
                About Qiffie
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/portfolio')} className="hover:text-blue-600 transition-colors">
                Portfolio Case Studies
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/careers')} className="hover:text-blue-600 transition-colors flex items-center gap-1.5">
                Careers
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                  Hiring
                </span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/blog')} className="hover:text-blue-600 transition-colors">
                Engineering Insights
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('/contact')} className="hover:text-blue-600 transition-colors">
                Contact & Inquiries
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter & Insights */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900">
            Technical Briefing
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Bi-weekly architectural breakdowns on AI agents, edge computing, and high-concurrency systems.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cto@enterprise.com"
                className="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-1.5 top-1.5 bottom-1.5 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
            {status === 'success' && (
              <p className="text-[11px] text-emerald-700 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> {msg}
              </p>
            )}
            {status === 'error' && (
              <p className="text-[11px] text-rose-600">{msg}</p>
            )}
          </form>

          {/* Social icons */}
          {enabledSocials.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-slate-600">
              {enabledSocials.map((social) => (
                <a
                  key={social.id || social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  title={social.name || social.platform}
                  className="p-2 rounded-lg bg-slate-50 border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-white transition-all shadow-2xs"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          © {new Date().getFullYear()} Qiffie Technologies LLC. All rights reserved. Innovate • Build • Elevate.
        </div>

        <div className="flex items-center gap-5">
          <button onClick={() => onNavigate('/privacy-policy')} className="hover:text-blue-600 transition-colors">
            Privacy Policy
          </button>
          <button onClick={() => onNavigate('/terms')} className="hover:text-blue-600 transition-colors">
            Terms of Service
          </button>
          <button onClick={() => onNavigate('/cookie-policy')} className="hover:text-blue-600 transition-colors">
            Cookie Policy
          </button>
          <button onClick={() => onNavigate('/sitemap.xml')} className="hover:text-blue-600 transition-colors">
            Sitemap
          </button>
        </div>
      </div>
    </footer>
  );
};
