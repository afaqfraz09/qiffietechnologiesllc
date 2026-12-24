import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { getCareers, submitJobApplication } from '../lib/firebase';
import { JobOpening } from '../types';
import { COMPANY_META } from '../data/siteArchitecture';

interface CareersPageProps {
  onNavigate: (path: string) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', resumeUrl: '', coverLetter: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getCareers()
      .then((list) => setJobs(list.filter((j) => j.isPublished)))
      .catch(() => {});
  }, []);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
  ];

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !form.name.trim() || !form.email.trim()) return;
    setSubmitting(true);
    try {
      await submitJobApplication({
        jobId: selectedJob.id,
        jobTitle: selectedJob.title,
        name: form.name,
        email: form.email,
        phone: form.phone,
        resumeUrl: form.resumeUrl,
        coverLetter: form.coverLetter,
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', resumeUrl: '', coverLetter: '' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title="Careers | Qiffie Technologies LLC"
        description="Explore open engineering, technical SEO, and paid media opportunities at Qiffie Technologies LLC."
        canonicalUrl={`${COMPANY_META.website}/careers`}
        breadcrumbs={breadcrumbs}
      />

      <section className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-22 space-y-5">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Careers
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
              Join a disciplined, remote-first engineering and growth team.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              We value thoughtful architecture, clear writing, reliable execution, and direct
              ownership across every project we deliver.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0A0F1C]">Open Roles</h2>
            {jobs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-8 text-sm text-slate-600">
                There are no published roles listed right now. You may still send an introductory
                note to{' '}
                <a href={`mailto:${COMPANY_META.email}`} className="text-blue-700 hover:underline">
                  {COMPANY_META.email}
                </a>
                .
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className={`rounded-xl border p-6 transition-colors ${
                      selectedJob?.id === job.id
                        ? 'border-blue-600 bg-blue-50/30'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="text-xs text-slate-500">
                          {job.department} · {job.location} · {job.type}
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#0A0F1C]">{job.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{job.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedJob(job);
                          setSubmitted(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                      >
                        Apply
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-7 space-y-5 sticky top-24">
              {selectedJob ? (
                submitted ? (
                  <div className="space-y-3 py-4">
                    <CheckCircle2 className="w-7 h-7 text-emerald-700" />
                    <h3 className="font-display text-xl font-bold text-[#0A0F1C]">
                      Application submitted
                    </h3>
                    <p className="text-sm text-slate-600">
                      Thank you for applying for {selectedJob.title}. Our team reviews every
                      submission carefully.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="space-y-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                        Apply for Role
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0A0F1C] mt-1">
                        {selectedJob.title}
                      </h3>
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Phone (Optional)"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <input
                      type="url"
                      placeholder="Resume / LinkedIn / Portfolio URL"
                      value={form.resumeUrl}
                      onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <textarea
                      rows={4}
                      placeholder="Brief introduction and relevant work..."
                      value={form.coverLetter}
                      onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-lg bg-[#0A0F1C] hover:bg-blue-700 text-white text-sm font-semibold transition-colors disabled:opacity-60"
                    >
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </form>
                )
              ) : (
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-[#0A0F1C]">
                    Select a role to apply
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Choose any published position on the left to submit your application directly,
                    or write to {COMPANY_META.email} for general inquiries.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
