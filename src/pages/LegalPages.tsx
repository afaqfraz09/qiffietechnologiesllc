import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { ShieldCheck } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigate }) => {
  const content = {
    privacy: {
      title: 'Enterprise Privacy Policy',
      date: 'Last Updated: August 2026',
      description: 'How Qiffie Technologies LLC collects, encrypts, and handles institutional client and website telemetry data.',
      sections: [
        {
          heading: '1. Commitment to Zero-Trust Data Governance',
          body: 'Qiffie Technologies LLC ("Qiffie", "we", "our") maintains a strict zero-trust data philosophy. We do not sell, rent, monetize, or train publicly accessible machine learning models on any client confidential data, codebase repositories, or communication records.'
        },
        {
          heading: '2. Information We Collect',
          body: 'We collect information provided directly through project scoping inquiries, newsletter registrations, job applications, and bilateral NDAs. This includes names, enterprise email domains, corporate phone numbers, and project technical specifications.'
        },
        {
          heading: '3. Data Security & Column-Level Encryption',
          body: 'All customer data transmitted to our systems is encrypted in transit using TLS 1.3 (AES-256 GCM) and encrypted at rest within our SOC2 Type II audited cloud database clusters. Access to production client data is restricted to authorized Principal Architects on a strict need-to-know basis via hardware MFA keys.'
        },
        {
          heading: '4. Third-Party Sub-Processors',
          body: 'We only partner with Tier-1 enterprise infrastructure providers including Google Cloud Platform, Amazon Web Services, Cloudflare, and Vercel. All sub-processors are bound by strict Data Protection Agreements (DPAs).'
        },
        {
          heading: '5. Data Subject Rights & Contact',
          body: 'To request complete data expungement, audit log exports, or formal compliance inquiries under GDPR/CCPA, please contact our Data Protection Officer at privacy@qiffie.com.'
        }
      ]
    },
    terms: {
      title: 'Master Terms of Service',
      date: 'Last Updated: August 2026',
      description: 'Standard terms of engagement, intellectual property transfer, and liability limitations for Qiffie Technologies LLC.',
      sections: [
        {
          heading: '1. Master Services Agreement (MSA) Supremacy',
          body: 'These Terms of Service govern general website access and preliminary consultation requests. For formal client engagements, a mutually executed Master Services Agreement (MSA) and Statement of Work (SOW) supersede these general terms.'
        },
        {
          heading: '2. 100% Intellectual Property (IP) Ownership',
          body: 'Upon final settlement of milestone invoices specified in a Statement of Work, Qiffie Technologies assigns 100% of all right, title, and interest in all custom-developed software source code, documentation, and design assets to the client.'
        },
        {
          heading: '3. Professional Warranties & SLA',
          body: 'We warrant that all custom code is free of known critical security vulnerabilities at the time of deployment and conforms to the functional specifications established in the applicable SOW. We provide a 90-day post-launch defect remediation warranty.'
        },
        {
          heading: '4. Limitation of Liability',
          body: 'In no event shall Qiffie Technologies LLC be liable for indirect, incidental, or consequential damages exceeding the total professional fees paid under the relevant engagement.'
        }
      ]
    },
    cookies: {
      title: 'Cookie & Telemetry Policy',
      date: 'Last Updated: August 2026',
      description: 'Details regarding cookies and anonymized performance telemetry utilized on qiffie.com.',
      sections: [
        {
          heading: '1. Purpose of Cookies',
          body: 'We use essential session tokens and anonymized performance cookies to ensure sub-millisecond edge routing, security anti-bot verification, and session persistence.'
        },
        {
          heading: '2. No Third-Party Advertising Trackers',
          body: 'Qiffie does not utilize invasive cross-site advertising trackers or third-party behavioral ad networks.'
        },
        {
          heading: '3. Managing Cookie Preferences',
          body: 'You may adjust your browser settings at any time to block or delete cookies. Blocking essential cookies may affect some website styling and navigation features.'
        }
      ]
    }
  }[type];

  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900">
      <SEOHead
        title={`${content.title} | Qiffie Technologies`}
        description={content.description}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-600">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Compliance & Legal Standards</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            {content.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">{content.date}</p>
        </div>

        <div className="space-y-6">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
