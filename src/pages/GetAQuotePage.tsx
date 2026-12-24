import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { submitLead } from '../lib/firebase';
import { COMPANY_META } from '../data/siteArchitecture';

interface GetAQuotePageProps {
  onNavigate: (path: string) => void;
}

const SERVICE_OPTIONS = [
  'Website Development',
  'Custom Website Development',
  'E-commerce Development',
  'Web Application Development',
  'SaaS Development',
  'WordPress Development',
  'Website Redesign',
  'Website Maintenance & Speed',
  'Technical SEO / SEO Audit',
  'Local / E-commerce / International SEO',
  'Google Ads / Performance Max',
  'Meta Ads (Facebook & Instagram)',
  'Google Merchant Center Setup / Recovery',
  'Qiffie SaaS Platform Inquiry',
];

export const GetAQuotePage: React.FC<GetAQuotePageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: 'United States',
    website: '',
    service: 'Website Development',
    budget: '$10,000 – $25,000',
    timeline: '1 – 3 Months',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Get a Quote', path: '/get-a-quote' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name.trim() || !form.email.trim() || !form.description.trim()) {
      setError('Please complete your name, email address, and project summary.');
      return;
    }
    setSubmitting(true);
    try {
      await submitLead({
        ...form,
        serviceInterest: form.service,
        estimatedBudget: form.budget,
        message: form.description,
        sourcePage: '/get-a-quote',
        projectType: 'Quote Request',
      });
      setSubmitted(true);
    } catch {
      setError('Unable to send your request right now. Please email inquiry@qiffie.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title="Get a Quote | Qiffie Technologies LLC"
        description="Request a structured scope and proposal for website development, SaaS engineering, technical SEO, Google Ads, Meta Ads, or Google Merchant Center."
        canonicalUrl={`${COMPANY_META.website}/get-a-quote`}
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 space-y-5">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Project Scoping
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
              Request a structured project quote.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Share your objectives, current URL, and preferred timeline. Every submission routes
              directly into our inquiry pipeline and is reviewed by our leadership team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-10 space-y-4">
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
                <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">
                  Quote request received.
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed max-w-xl">
                  Thank you, {form.name}. Your project scope has been recorded securely in our CRM.
                  We will follow up at {form.email} from {COMPANY_META.email}.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A0F1C] text-white text-sm font-semibold"
                  >
                    Return Home
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-8 md:p-10 space-y-6"
              >
                {error && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Company
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Current Website URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Country / Market
                    </label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-700"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Other International</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Primary Service
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-700"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-700"
                    >
                      <option>Under $10,000</option>
                      <option>$10,000 – $25,000</option>
                      <option>$25,000 – $50,000</option>
                      <option>$50,000 – $100,000</option>
                      <option>$100,000+</option>
                      <option>To be scoped</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Target Timeline
                    </label>
                    <select
                      value={form.timeline}
                      onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-blue-700"
                    >
                      <option>Immediate</option>
                      <option>1 – 3 Months</option>
                      <option>3 – 6 Months</option>
                      <option>Planning / Exploratory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Project Objectives & Context *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Briefly describe what you are building, redesigning, migrating, or auditing..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-blue-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Quote Request'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-7 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                What Happens Next
              </div>
              <ol className="space-y-4 text-sm text-slate-700">
                <li>
                  <span className="font-mono text-xs text-blue-700 mr-2">01</span>
                  Initial review of your URL, objectives, and technical constraints.
                </li>
                <li>
                  <span className="font-mono text-xs text-blue-700 mr-2">02</span>
                  Written clarification questions or brief discovery call scheduling.
                </li>
                <li>
                  <span className="font-mono text-xs text-blue-700 mr-2">03</span>
                  Structured scope outline covering deliverables, phasing, and ownership.
                </li>
              </ol>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0A0F1C]">
                <Mail className="w-4 h-4 text-blue-700" />
                Direct Email
              </div>
              <a
                href={`mailto:${COMPANY_META.email}`}
                className="text-sm text-blue-700 hover:underline block"
              >
                {COMPANY_META.email}
              </a>
              <p className="text-xs text-slate-500 leading-relaxed">
                {COMPANY_META.legalName} · Founded by {COMPANY_META.founder}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
