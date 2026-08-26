import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Send,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { JobListing } from '../types';
import { getJobListings, submitJobApplication } from '../lib/firebase';
import { SEOHead } from '../components/common/SEOHead';

interface CareersPageProps {
  onNavigate: (path: string) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  // Application Modal state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantResumeUrl, setApplicantResumeUrl] = useState('');
  const [applicantCoverLetter, setApplicantCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  useEffect(() => {
    getJobListings().then((list) => {
      setJobs(list);
      setLoading(false);
    });
  }, []);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    setSubmitting(true);
    try {
      await submitJobApplication({
        jobId: selectedJob.id,
        jobTitle: selectedJob.title,
        applicantName,
        applicantEmail,
        resumeUrl: applicantResumeUrl,
        coverLetter: applicantCoverLetter,
        status: 'new',
      });
      setSubmitting(false);
      setApplySuccess(true);
      confetti({ particleCount: 70, spread: 60 });
    } catch (err) {
      setSubmitting(false);
      alert('Failed to submit application. Please email careers@qiffie.com');
    }
  };

  const perks = [
    { title: '100% Remote & Asynchronous First', desc: 'Work from anywhere across North America, Europe, or Asia with flexible hours.' },
    { title: 'Top 5% Global Compensation', desc: 'Competitive baseline salaries in USD, annual bonus multipliers, and equity participation.' },
    { title: '$5,000 Annual Hardware & Workspace Stipend', desc: 'Top-spec MacBook Pro M3/M4, 4K displays, ergonomic furniture, and high-speed fiber internet.' },
    { title: '$3,500 Learning & Conference Grant', desc: 'Unlimited books, subscriptions, and budget to attend NeurIPS, React Advanced, AWS re:Invent, or DEF CON.' },
    { title: 'Comprehensive Health & Wellness', desc: '100% premium medical, dental, vision, mental health coaching, and gym memberships.' },
    { title: 'Mandatory 28 Days Minimum PTO', desc: 'We take rest seriously. Take the time you need to recharge without checking Slack.' }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title="Careers at Qiffie Technologies | Senior Engineering & Design"
        description="Join an elite squad of Staff and Principal engineers building mission-critical software and AI infrastructure."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <span>Engineering Culture</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Build Software That Matters Alongside Elite Peers.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We do not have bloated management layers or political red tape. We are a high-autonomy team of senior engineers and product designers solving complex distributed systems and AI challenges.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="space-y-6">
          <div className="text-xs uppercase font-bold tracking-widest text-blue-600">
            Why High-Caliber Engineers Join Qiffie
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Roles */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold text-slate-900">Active Open Positions</h2>
              <p className="text-xs text-slate-500">Currently interviewing for Q3/Q4 engineering pods.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-semibold w-fit">
              {jobs.length} Open Roles
            </span>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-500">Loading open positions...</div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-500/50 hover:shadow-lg transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 font-semibold border border-blue-200">
                        {job.department}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-600 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {job.location}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-600 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {job.type}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-emerald-700 font-semibold flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5" />
                        {job.salaryRange}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900">{job.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{job.description}</p>

                    <div className="space-y-1.5 pt-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Key Requirements:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
                        {job.requirements.slice(0, 4).map((req, rIdx) => (
                          <div key={rIdx} className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                            <span className="truncate">{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setApplySuccess(false);
                    }}
                    className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Apply for Role</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-mono text-blue-600 font-semibold">{selectedJob.department}</span>
              <h3 className="text-2xl font-bold text-slate-900">Apply: {selectedJob.title}</h3>
              <p className="text-xs text-slate-500">{selectedJob.location} • {selectedJob.salaryRange}</p>
            </div>

            {applySuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Application Received!</h4>
                <p className="text-xs text-slate-600">
                  Our engineering leads review all candidate submissions within 3 business days. We will be in touch via email.
                </p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white rounded-xl shadow-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Marcus Miller"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="marcus@domain.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Resume Link / LinkedIn / GitHub *</label>
                  <input
                    type="url"
                    required
                    value={applicantResumeUrl}
                    onChange={(e) => setApplicantResumeUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/username or https://github.com/..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Why are you interested in Qiffie? (Optional)</label>
                  <textarea
                    rows={3}
                    value={applicantCoverLetter}
                    onChange={(e) => setApplicantCoverLetter(e.target.value)}
                    placeholder="Tell us about the most complex technical system you've engineered..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Transmitting...' : 'Submit Application'}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
