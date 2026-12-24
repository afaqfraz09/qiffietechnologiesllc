import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  MessageSquare,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitLead } from '../lib/firebase';
import { SEOHead } from '../components/common/SEOHead';
import { useCompanySettings } from '../hooks/useCompanySettings';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { settings } = useCompanySettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceInterest: 'Custom Web Application Development',
    estimatedBudget: '$25,000 – $50,000',
    timeline: 'Within 30 Days',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        service: formData.serviceInterest,
        serviceInterest: formData.serviceInterest,
        projectType: 'Bespoke Enterprise Development',
        budget: formData.estimatedBudget,
        estimatedBudget: formData.estimatedBudget,
        timeline: formData.timeline,
        description: formData.message,
        message: formData.message,
        sourcePage: 'contact_page',
        country: 'Global'
      });

      setLoading(false);
      setSuccess(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      setLoading(false);
      setError('An error occurred while transmitting your inquiry. Please email inquiry@qiffie.com directly.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Contact & Technical Consultation | Qiffie Technologies"
        description="Connect directly with senior architects at Qiffie Technologies. Receive a detailed architecture scoping document and proposal within 48 hours."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Direct Access to Senior Architects</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Let’s Build Something Mission-Critical.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Fill out the technical brief below or contact our global headquarters directly. We respond with a comprehensive scoping outline and NDA within 24–48 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Direct Contact & HQ Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Global Headquarters</h2>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3 text-slate-700">
                  <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">New York, NY (HQ)</div>
                    <div className="text-slate-600">{settings.address || 'One World Trade Center, Suite 8500, New York, NY 10007, United States'}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-700">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900">Executive Inquiries</div>
                    <a href={`mailto:${settings.email || 'inquiry@qiffie.com'}`} className="text-blue-600 hover:underline">
                      {settings.email || 'inquiry@qiffie.com'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-700">
                  <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900">Direct Line</div>
                    <a href={`tel:${(settings.phone || '+18007433438').replace(/[^+\d]/g, '')}`} className="text-slate-700 hover:text-blue-600">
                      {settings.phone || '+1 (800) 743-3438'}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-700">
                  <Clock className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <div className="font-bold text-slate-900">Operating Hours</div>
                    <div className="text-slate-600">{settings.businessHours || 'Monday – Friday: 8:00 AM – 8:00 PM EST (24/7 Priority Emergency Support for Retained Enterprise Clients)'}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Guarantees Card */}
            <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-4 shadow-xl">
              <div className="text-xs uppercase font-bold tracking-wider text-blue-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                The Qiffie Consultation Guarantee
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Immediate bilateral Non-Disclosure Agreement (NDA)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Scoping review led directly by Principal Architects (no sales reps)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Actionable sprint architecture & transparent fixed investment estimate</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-md">
              {success ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-2xl font-bold text-slate-900">Inquiry Transmitted Successfully</h3>
                    <p className="text-sm text-slate-600">
                      Thank you for reaching out. Our Principal Architecture team has received your brief and will review your specifications before following up within 24–48 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        serviceInterest: 'Custom Web Application Development',
                        estimatedBudget: '$25,000 – $50,000',
                        timeline: 'Within 30 Days',
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-slate-900">Project Scoping Brief</h2>
                    <p className="text-xs text-slate-500">Please provide high-level context regarding your timeline, scope, and objectives.</p>
                  </div>

                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="s.jenkins@enterprise.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Company / Organization *</label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Aetheria Health Inc."
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2834"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Primary Discipline</label>
                      <select
                        value={formData.serviceInterest}
                        onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      >
                        <option value="Custom Web Application Development">Custom Web Application Development</option>
                        <option value="Native & Cross-Platform Mobile Apps">Native & Cross-Platform Mobile Apps</option>
                        <option value="Custom Enterprise Software & ERP">Custom Enterprise Software & ERP</option>
                        <option value="AI Solutions & Machine Learning">AI Solutions & Machine Learning</option>
                        <option value="Autonomous AI Agents & Automation">Autonomous AI Agents & Automation</option>
                        <option value="Enterprise UI/UX & Design Systems">Enterprise UI/UX & Design Systems</option>
                        <option value="Technical SEO & Performance Growth">Technical SEO & Performance Growth</option>
                        <option value="Website Redesign & Platform Rebuild">Website Redesign & Platform Rebuild</option>
                        <option value="Dedicated Product Squad Engagement">Dedicated Product Squad Engagement</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Investment Budget Range</label>
                      <select
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      >
                        <option value="$15,000 – $25,000">$15,000 – $25,000</option>
                        <option value="$25,000 – $50,000">$25,000 – $50,000</option>
                        <option value="$50,000 – $100,000">$50,000 – $100,000</option>
                        <option value="$100,000 – $250,000+">$100,000 – $250,000+</option>
                        <option value="Retainer / Dedicated Squad ($18k/mo+)">Retainer / Dedicated Squad ($18k/mo+)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Project Overview & Objectives *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project, existing architecture, target users, and key milestones..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-xl text-sm transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Submit Architecture Scoping Brief</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
