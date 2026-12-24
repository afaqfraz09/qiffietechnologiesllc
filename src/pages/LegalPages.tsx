import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { COMPANY_META } from '../data/siteArchitecture';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies' | 'disclaimer';
  onNavigate: (path: string) => void;
}

const LEGAL_CONTENT: Record<
  LegalPageProps['type'],
  {
    path: string;
    title: string;
    date: string;
    description: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    date: 'Last Updated: December 24, 2026',
    description:
      'How Qiffie Technologies LLC collects, uses, stores, and protects contact and inquiry information submitted through qiffie.com.',
    sections: [
      {
        heading: '1. Overview',
        body: 'Qiffie Technologies LLC ("Qiffie", "we", "our") respects your privacy. This policy explains what information we collect when you browse qiffie.com, submit a quote or contact inquiry, subscribe to updates, or apply for an open role.',
      },
      {
        heading: '2. Information We Collect',
        body: 'We collect contact and project information that you voluntarily provide—such as name, company, email address, phone number, website URL, project objectives, and job application details—along with basic technical logs required to maintain site reliability.',
      },
      {
        heading: '3. How We Use Information',
        body: 'Submitted details are used to respond to inquiries, prepare project scopes, evaluate job applications, deliver requested newsletter updates, and improve the clarity and security of our website. We do not sell personal information to third parties.',
      },
      {
        heading: '4. Storage & Service Providers',
        body: 'Website data and inquiry records are stored using cloud infrastructure providers configured to support our platform operations. We retain records only as long as necessary to fulfill business, communication, or legal requirements.',
      },
      {
        heading: '5. Your Rights & Contact',
        body: 'To request access to, correction of, or deletion of personal information you have submitted to us, please write to inquiry@qiffie.com.',
      },
    ],
  },
  terms: {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions',
    date: 'Last Updated: December 24, 2026',
    description:
      'General website terms, intellectual property rules, and engagement guidelines for Qiffie Technologies LLC.',
    sections: [
      {
        heading: '1. Use of Website',
        body: 'By accessing qiffie.com, you agree to use this website for lawful informational and business inquiry purposes without attempting to disrupt, scrape, or compromise site operations.',
      },
      {
        heading: '2. Written Agreements Govern Client Work',
        body: 'Information published on this website is general in nature and does not create a binding service contract. Formal project engagements, deliverables, timelines, payment terms, and intellectual property transfers are governed by a separate written agreement signed by both parties.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All original copy, architecture diagrams, brand marks, software interfaces, and visual assets published on qiffie.com remain the property of Qiffie Technologies LLC unless otherwise noted.',
      },
      {
        heading: '4. Third-Party Links & Services',
        body: 'Pages may reference third-party platforms such as Google Ads, Google Merchant Center, Meta Ads, or cloud infrastructure providers. Those platforms are governed by their own terms and policies.',
      },
      {
        heading: '5. Limitation of Liability',
        body: 'Qiffie Technologies LLC provides website content on an "as is" basis without express or implied warranties and shall not be liable for indirect or consequential damages arising solely from website browsing.',
      },
    ],
  },
  cookies: {
    path: '/cookie-policy',
    title: 'Cookie Policy',
    date: 'Last Updated: December 24, 2026',
    description:
      'Explanation of cookies and browser storage used by Qiffie Technologies LLC to support navigation, preferences, and site performance.',
    sections: [
      {
        heading: '1. What Cookies & Browser Storage Are',
        body: 'Cookies and local browser storage are small pieces of data saved by your browser to remember preferences, maintain session state, and support core website features.',
      },
      {
        heading: '2. Essential Storage',
        body: 'We use essential browser storage to support form state, admin session authentication where authorized, and fast local caching of site configuration.',
      },
      {
        heading: '3. Analytics & Support Widgets',
        body: 'If embedded widgets (such as the footer chat assistant) or analytics tools are enabled, those third-party scripts may place functional cookies strictly subject to their respective privacy disclosures.',
      },
      {
        heading: '4. Managing Preferences',
        body: 'You can clear or restrict cookies and local storage anytime through your browser settings. Disabling essential storage may affect interactive forms or authenticated admin sessions.',
      },
    ],
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Disclaimer',
    date: 'Last Updated: December 24, 2026',
    description:
      'General informational disclaimer regarding engineering, SEO, paid advertising, and Merchant Center guidance published by Qiffie Technologies LLC.',
    sections: [
      {
        heading: '1. General Information Only',
        body: 'Articles, checklists, glossaries, and service guides on qiffie.com are published for general informational purposes and do not constitute legal, financial, or regulatory compliance advice.',
      },
      {
        heading: '2. Search & Advertising Outcomes',
        body: 'Search engine rankings, ad auction costs, and Merchant Center review approvals depend on external platform algorithms, competitive markets, website policy adherence, and ongoing execution. Qiffie Technologies LLC does not guarantee specific rankings, ROAS figures, or reinstatement outcomes.',
      },
      {
        heading: '3. Platform Independence',
        body: 'Qiffie Technologies LLC is an independent technology company and is not affiliated with, endorsed by, or officially sponsored by Google LLC, Meta Platforms Inc., or other referenced third-party platforms.',
      },
      {
        heading: '4. Questions',
        body: 'For clarification regarding any statement or documentation on this website, contact inquiry@qiffie.com.',
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigate }) => {
  const data = LEGAL_CONTENT[type];
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: data.title, path: data.path },
  ];

  const links: { type: LegalPageProps['type']; label: string; path: string }[] = [
    { type: 'privacy', label: 'Privacy Policy', path: '/privacy-policy' },
    { type: 'terms', label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { type: 'cookies', label: 'Cookie Policy', path: '/cookie-policy' },
    { type: 'disclaimer', label: 'Disclaimer', path: '/disclaimer' },
  ];

  return (
    <div className="bg-white text-[#0A0F1C]">
      <SEOHead
        title={`${data.title} | ${COMPANY_META.legalName}`}
        description={data.description}
        canonicalUrl={`${COMPANY_META.website}${data.path}`}
        breadcrumbs={breadcrumbs}
      />

      <div className="border-b border-slate-200 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-6 h-12 text-xs font-semibold overflow-x-auto whitespace-nowrap">
          {links.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.path);
              }}
              className={`h-full inline-flex items-center border-b-2 transition-colors ${
                type === item.type
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <section className="py-16 md:py-22 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0F1C]">
              {data.title}
            </h1>
            <div className="text-xs font-mono text-slate-500">{data.date}</div>
            <p className="text-base text-slate-600 leading-relaxed pt-2">{data.description}</p>
          </div>

          <div className="pt-8 divide-y divide-slate-200 border-t border-slate-200">
            {data.sections.map((section) => (
              <div key={section.heading} className="py-7 space-y-2.5">
                <h2 className="font-display text-xl font-bold text-[#0A0F1C]">{section.heading}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
