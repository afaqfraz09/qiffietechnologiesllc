import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { FOOTER_COLUMNS, COMPANY_META } from '../../data/siteArchitecture';
import { useCompanySettings } from '../../hooks/useCompanySettings';
import { submitNewsletter } from '../../lib/firebase';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings } = useCompanySettings();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const contactEmail = settings.email || COMPANY_META.email;
  const enabledSocials = (settings.socialLinks || []).filter((s) => s.isEnabled && s.url);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) return;
    setSubmitting(true);
    try {
      await submitNewsletter(trimmed);
      setSubscribed(true);
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0A0F1C] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        {/* Upper Brand & Newsletter Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus:outline-none"
              aria-label="Qiffie Technologies LLC Home"
            >
              <div className="bg-white/95 rounded-lg px-3 py-2 inline-flex items-center">
                <Logo size="sm" />
              </div>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {COMPANY_META.legalName} engineers custom web platforms, technical SEO systems,
              Google and Meta advertising operations, Merchant Center infrastructure, and the
              Qiffie software platform for organizations worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                {contactEmail}
              </a>
              {settings.phone && (
                <a
                  href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {settings.phone}
                </a>
              )}
            </div>
            {enabledSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-between gap-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 md:p-7">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-sm">
                  <div className="text-sm font-semibold text-white">
                    Engineering & Search Briefings
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Occasional technical notes on web architecture, search migration, paid media
                    hygiene, and Qiffie product releases.
                  </p>
                </div>

                {subscribed ? (
                  <div className="inline-flex items-center gap-2 text-sm text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Subscribed. Thank you.
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-label="Email address for newsletter"
                      className="min-w-0 flex-1 md:w-56 px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors disabled:opacity-60"
                    >
                      Subscribe
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span>Founded by {COMPANY_META.founder}</span>
              <span>·</span>
              <span>Serving USA · UK · Canada · Australia</span>
              <span>·</span>
              <a
                href="/get-a-quote"
                onClick={(e) => handleLink(e, '/get-a-quote')}
                className="text-slate-200 hover:text-white underline underline-offset-4 transition-colors"
              >
                Start a project inquiry
              </a>
            </div>
          </div>
        </div>

        {/* Multi-Column Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10 py-14">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                {col.heading}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLink(e, link.path)}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Sitemap Row */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_META.legalName}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-and-conditions" onClick={(e) => handleLink(e, '/terms-and-conditions')} className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </a>
            <a href="/cookie-policy" onClick={(e) => handleLink(e, '/cookie-policy')} className="hover:text-slate-300 transition-colors">
              Cookie Policy
            </a>
            <a href="/disclaimer" onClick={(e) => handleLink(e, '/disclaimer')} className="hover:text-slate-300 transition-colors">
              Disclaimer
            </a>
            <a href="/sitemap_index.xml" onClick={(e) => handleLink(e, '/sitemap_index.xml')} className="hover:text-slate-300 transition-colors">
              Sitemap
            </a>
            <a href="/robots.txt" onClick={(e) => handleLink(e, '/robots.txt')} className="hover:text-slate-300 transition-colors">
              Robots.txt
            </a>
            <a href="/admin" onClick={(e) => handleLink(e, '/admin')} className="hover:text-slate-300 transition-colors">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
