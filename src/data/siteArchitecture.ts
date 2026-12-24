import { RedirectRule } from '../types';

export const COMPANY_META = {
  legalName: 'Qiffie Technologies LLC',
  brandName: 'Qiffie Technologies',
  founder: 'Afaq Fraz',
  founderRole: 'Founder & Chief Executive Officer',
  website: 'https://qiffie.com',
  email: 'inquiry@qiffie.com',
  tagline: 'Digital engineering, search authority, and performance acquisition built for durable growth.',
  description:
    'Qiffie Technologies LLC partners with ambitious companies across the United States, United Kingdom, Canada, and Australia to engineer custom web platforms, execute technical SEO, manage profitable Google and Meta advertising systems, resolve Merchant Center infrastructure, and build the Qiffie software platform.',
  lastContentUpdate: '2026-12-24',
} as const;

export const DEFAULT_REDIRECTS: RedirectRule[] = [
  {
    id: 'redir-web-dev',
    from: '/services/web-development',
    to: '/services/website-development',
    code: 301,
    note: 'Canonical migration from legacy web-development slug to website-development.',
    createdAt: '2026-12-24',
  },
  {
    id: 'redir-terms',
    from: '/terms',
    to: '/terms-and-conditions',
    code: 301,
    note: 'Standardized legal URL for Terms & Conditions.',
    createdAt: '2026-12-24',
  },
  {
    id: 'redir-process',
    from: '/process',
    to: '/about/our-process',
    code: 301,
    note: 'Consolidated process documentation under /about/our-process.',
    createdAt: '2026-12-24',
  },
  {
    id: 'redir-work',
    from: '/work',
    to: '/portfolio',
    code: 301,
    note: 'Legacy shortcut redirecting to Portfolio index.',
    createdAt: '2026-12-24',
  },
  {
    id: 'redir-insights',
    from: '/insights',
    to: '/blog',
    code: 301,
    note: 'Legacy insights alias pointing to editorial blog index.',
    createdAt: '2026-12-24',
  },
  {
    id: 'redir-quote',
    from: '/quote',
    to: '/get-a-quote',
    code: 301,
    note: 'Short URL mapped to dedicated scoping page.',
    createdAt: '2026-12-24',
  },
];

export interface MegaMenuGroup {
  heading: string;
  description: string;
  links: { label: string; path: string; description: string }[];
}

export const MEGA_MENUS: Record<
  'services' | 'industries' | 'products' | 'resources' | 'company',
  {
    label: string;
    overviewPath: string;
    overviewTitle: string;
    overviewDesc: string;
    groups: MegaMenuGroup[];
    featured: { eyebrow: string; title: string; description: string; path: string; cta: string };
  }
> = {
  services: {
    label: 'Services',
    overviewPath: '/services',
    overviewTitle: 'All Services Directory',
    overviewDesc: 'Explore 30+ specialized engineering, search, paid media, and commerce disciplines.',
    groups: [
      {
        heading: 'Web & Product Engineering',
        description: 'Custom sites, applications, commerce, and speed optimization.',
        links: [
          { label: 'Website Development', path: '/services/website-development', description: 'Flagship corporate & marketing builds' },
          { label: 'Custom Website Development', path: '/services/custom-website-development', description: 'Bespoke architectures without templates' },
          { label: 'Ecommerce Development', path: '/services/ecommerce-development', description: 'Conversion-focused online storefronts' },
          { label: 'Web Application Development', path: '/services/web-application-development', description: 'Full-stack portals and internal tools' },
          { label: 'SaaS Development', path: '/services/saas-development', description: 'Multi-tenant software products' },
          { label: 'WordPress Development', path: '/services/wordpress-development', description: 'Clean editorial CMS engineering' },
          { label: 'Website Redesign', path: '/services/website-redesign', description: 'SEO-safe visual & technical rebuilds' },
          { label: 'Maintenance & Speed', path: '/services/website-speed-optimization', description: 'Core Web Vitals & ongoing care' },
        ],
      },
      {
        heading: 'Search Engine Optimization',
        description: 'Sustainable organic growth built on crawlability and authority.',
        links: [
          { label: 'SEO Overview', path: '/services/seo', description: 'Full-lifecycle organic search programs' },
          { label: 'Technical SEO', path: '/services/technical-seo', description: 'Crawl budget, schema, rendering' },
          { label: 'Local SEO', path: '/services/local-seo', description: 'Regional search & map pack visibility' },
          { label: 'Ecommerce SEO', path: '/services/ecommerce-seo', description: 'Category & product page rankings' },
          { label: 'International SEO', path: '/services/international-seo', description: 'Multi-region hreflang strategy' },
          { label: 'On-Page & Off-Page SEO', path: '/services/on-page-seo', description: 'Content depth & digital authority' },
          { label: 'SEO Audit', path: '/services/seo-audit', description: 'Diagnostic technical & content review' },
        ],
      },
      {
        heading: 'Paid Media & Merchant Center',
        description: 'Disciplined Google Ads, Meta Ads, and Shopping feeds.',
        links: [
          { label: 'Google Ads', path: '/services/google-ads', description: 'Search, Display, YouTube & PMax' },
          { label: 'Google Search Ads', path: '/services/google-search-ads', description: 'High-intent demand capture' },
          { label: 'Performance Max', path: '/services/performance-max', description: 'Full-funnel signal-driven campaigns' },
          { label: 'Meta Ads', path: '/services/meta-ads', description: 'Facebook & Instagram acquisition' },
          { label: 'Google Merchant Center', path: '/services/google-merchant-center', description: 'Shopping infrastructure & feeds' },
          { label: 'Merchant Center Setup', path: '/services/merchant-center-setup', description: 'Compliant account configuration' },
          { label: 'Suspension Recovery', path: '/services/merchant-center-suspension', description: 'Policy audit & reinstatement' },
          { label: 'Product Feed Optimization', path: '/services/product-feed-optimization', description: 'Attribute & title enrichment' },
        ],
      },
    ],
    featured: {
      eyebrow: 'Flagship Platform',
      title: 'Qiffie SaaS Platform',
      description: 'Our unified workspace product designed to streamline digital operations and growth visibility.',
      path: '/products/qiffie',
      cta: 'Explore Qiffie Product',
    },
  },
  industries: {
    label: 'Industries',
    overviewPath: '/industries',
    overviewTitle: 'Industry Practices',
    overviewDesc: 'Dedicated technical and acquisition frameworks tailored to sector realities.',
    groups: [
      {
        heading: 'Commerce & Consumer',
        description: 'Storefronts, feeds, and high-intent customer acquisition.',
        links: [
          { label: 'Ecommerce', path: '/industries/ecommerce', description: 'Storefronts, SEO & Shopping feeds' },
          { label: 'Retail', path: '/industries/retail', description: 'Omnichannel visibility & local demand' },
          { label: 'Startups', path: '/industries/startups', description: 'MVP architecture & launch growth' },
          { label: 'Professional Services', path: '/industries/professional-services', description: 'Lead generation & authority sites' },
        ],
      },
      {
        heading: 'Regulated & Complex Sectors',
        description: 'Trust-first architecture, accessibility, and multi-stakeholder flows.',
        links: [
          { label: 'Healthcare', path: '/industries/healthcare', description: 'Accessible patient portals & local search' },
          { label: 'Real Estate', path: '/industries/real-estate', description: 'Listing platforms & regional lead capture' },
          { label: 'Logistics', path: '/industries/logistics', description: 'Operational web systems & B2B search' },
          { label: 'Education', path: '/industries/education', description: 'Enrollment sites & program SEO' },
        ],
      },
    ],
    featured: {
      eyebrow: 'Global Delivery',
      title: 'International Markets',
      description: 'Serving organizations across the USA, United Kingdom, Canada, and Australia.',
      path: '/locations/usa',
      cta: 'View Regional Pages',
    },
  },
  products: {
    label: 'Products',
    overviewPath: '/products',
    overviewTitle: 'Software Products',
    overviewDesc: 'First-party software engineered by Qiffie Technologies LLC.',
    groups: [
      {
        heading: 'Qiffie SaaS Suite',
        description: 'Built from our experience running web, SEO, and paid systems.',
        links: [
          { label: 'Qiffie Overview', path: '/products/qiffie', description: 'Platform vision & positioning' },
          { label: 'Features', path: '/products/qiffie/features', description: 'Core modules and workflow tools' },
          { label: 'How It Works', path: '/products/qiffie/how-it-works', description: 'Step-by-step operating model' },
          { label: 'Roadmap', path: '/products/qiffie/roadmap', description: 'Planned capabilities & releases' },
          { label: 'Product FAQ', path: '/products/qiffie/faq', description: 'Deployment, security & pricing questions' },
          { label: 'Updates & Changelog', path: '/products/qiffie/updates', description: 'Recent milestones and releases' },
        ],
      },
    ],
    featured: {
      eyebrow: 'Request Access',
      title: 'See Qiffie in Action',
      description: 'Book a guided walkthrough with our product team to evaluate fit for your organization.',
      path: '/get-a-quote',
      cta: 'Request Product Briefing',
    },
  },
  resources: {
    label: 'Resources',
    overviewPath: '/resources',
    overviewTitle: 'Resource Library',
    overviewDesc: 'Technical guides, editorial research, glossaries, and architecture documentation.',
    groups: [
      {
        heading: 'Editorial & Research',
        description: 'Long-form guidance on engineering, search, and paid acquisition.',
        links: [
          { label: 'Blog & Insights', path: '/blog', description: 'Engineering and growth perspectives' },
          { label: 'Articles', path: '/articles', description: 'Editorial essays and analysis' },
          { label: 'Guides', path: '/guides', description: 'Comprehensive operational playbooks' },
          { label: 'News', path: '/news', description: 'Company announcements and releases' },
        ],
      },
      {
        heading: 'Reference & Proof',
        description: 'Structured definitions, FAQs, and project documentation.',
        links: [
          { label: 'Case Studies', path: '/case-studies', description: 'Engagement architectures & outcomes' },
          { label: 'Portfolio', path: '/portfolio', description: 'Selected software & web projects' },
          { label: 'Knowledge Center', path: '/knowledge-center', description: 'Searchable reference documentation' },
          { label: 'Glossary', path: '/glossary', description: 'Engineering, SEO & ads definitions' },
          { label: 'FAQs', path: '/faqs', description: 'Answers on process, billing & scope' },
        ],
      },
    ],
    featured: {
      eyebrow: 'Editorial Roadmap',
      title: 'Technical Briefings',
      description: 'Our 100-article research program covers modern web builds, SEO audits, Shopping feeds, and paid scale.',
      path: '/guides',
      cta: 'Browse Guides',
    },
  },
  company: {
    label: 'Company',
    overviewPath: '/about',
    overviewTitle: 'About Qiffie Technologies LLC',
    overviewDesc: 'Our mission, engineering leadership, delivery methodology, and global presence.',
    groups: [
      {
        heading: 'Organization',
        description: 'Who we are and what guides our work.',
        links: [
          { label: 'About Qiffie', path: '/about', description: 'Company profile and principles' },
          { label: 'Our Story', path: '/about/our-story', description: 'How Qiffie Technologies LLC began' },
          { label: 'Mission', path: '/about/mission', description: 'Why we build durable digital systems' },
          { label: 'Vision', path: '/about/vision', description: 'Long-term direction and product focus' },
        ],
      },
      {
        heading: 'Leadership & Craft',
        description: 'People, engineering discipline, and technology foundations.',
        links: [
          { label: 'Leadership', path: '/about/leadership', description: 'Executive and practice leads' },
          { label: 'Founder — Afaq Fraz', path: '/about/founder', description: 'Founder profile & perspective' },
          { label: 'Our Process', path: '/about/our-process', description: 'Discovery to continuous optimization' },
          { label: 'Our Technology', path: '/about/our-technology', description: 'Stack standards and architecture' },
        ],
      },
      {
        heading: 'Connect & Locations',
        description: 'Work with our team across international time zones.',
        links: [
          { label: 'Contact', path: '/contact', description: 'Reach inquiry@qiffie.com directly' },
          { label: 'Get a Quote', path: '/get-a-quote', description: 'Structured project scoping request' },
          { label: 'Careers', path: '/careers', description: 'Open roles and talent inquiries' },
          { label: 'United States', path: '/locations/usa', description: 'North American engagements' },
          { label: 'United Kingdom', path: '/locations/uk', description: 'UK and European delivery' },
          { label: 'Canada', path: '/locations/canada', description: 'Canadian enterprise clients' },
          { label: 'Australia', path: '/locations/australia', description: 'APAC digital partnerships' },
        ],
      },
    ],
    featured: {
      eyebrow: 'Founder Note',
      title: 'Led by Afaq Fraz',
      description: 'Qiffie Technologies LLC unites disciplined software engineering with accountable commercial growth.',
      path: '/about/founder',
      cta: 'Read Founder Profile',
    },
  },
};

export const FOOTER_COLUMNS = [
  {
    heading: 'Web & Engineering',
    links: [
      { label: 'Website Development', path: '/services/website-development' },
      { label: 'Custom Websites', path: '/services/custom-website-development' },
      { label: 'Ecommerce Development', path: '/services/ecommerce-development' },
      { label: 'Web Applications', path: '/services/web-application-development' },
      { label: 'SaaS Development', path: '/services/saas-development' },
      { label: 'WordPress Development', path: '/services/wordpress-development' },
      { label: 'Website Redesign', path: '/services/website-redesign' },
      { label: 'Website Maintenance', path: '/services/website-maintenance' },
      { label: 'Speed Optimization', path: '/services/website-speed-optimization' },
    ],
  },
  {
    heading: 'SEO & Paid Growth',
    links: [
      { label: 'SEO Services', path: '/services/seo' },
      { label: 'Technical SEO', path: '/services/technical-seo' },
      { label: 'Local SEO', path: '/services/local-seo' },
      { label: 'Ecommerce SEO', path: '/services/ecommerce-seo' },
      { label: 'Google Ads', path: '/services/google-ads' },
      { label: 'Performance Max', path: '/services/performance-max' },
      { label: 'Meta Ads', path: '/services/meta-ads' },
      { label: 'Google Merchant Center', path: '/services/google-merchant-center' },
      { label: 'Suspension Recovery', path: '/services/merchant-center-suspension' },
    ],
  },
  {
    heading: 'Products & Industries',
    links: [
      { label: 'Qiffie Platform', path: '/products/qiffie' },
      { label: 'Product Features', path: '/products/qiffie/features' },
      { label: 'How It Works', path: '/products/qiffie/how-it-works' },
      { label: 'Roadmap', path: '/products/qiffie/roadmap' },
      { label: 'Ecommerce', path: '/industries/ecommerce' },
      { label: 'Healthcare', path: '/industries/healthcare' },
      { label: 'Real Estate', path: '/industries/real-estate' },
      { label: 'Logistics', path: '/industries/logistics' },
      { label: 'Startups', path: '/industries/startups' },
    ],
  },
  {
    heading: 'Company & Markets',
    links: [
      { label: 'About Qiffie', path: '/about' },
      { label: 'Our Story', path: '/about/our-story' },
      { label: 'Founder — Afaq Fraz', path: '/about/founder' },
      { label: 'Our Process', path: '/about/our-process' },
      { label: 'Careers', path: '/careers' },
      { label: 'United States', path: '/locations/usa' },
      { label: 'United Kingdom', path: '/locations/uk' },
      { label: 'Canada', path: '/locations/canada' },
      { label: 'Australia', path: '/locations/australia' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Blog', path: '/blog' },
      { label: 'Guides', path: '/guides' },
      { label: 'Case Studies', path: '/case-studies' },
      { label: 'Portfolio', path: '/portfolio' },
      { label: 'Knowledge Center', path: '/knowledge-center' },
      { label: 'Glossary', path: '/glossary' },
      { label: 'FAQs', path: '/faqs' },
      { label: 'Contact', path: '/contact' },
      { label: 'Get a Quote', path: '/get-a-quote' },
    ],
  },
];

export const STATIC_SITEMAP_PAGES = [
  '/',
  '/about',
  '/about/our-story',
  '/about/mission',
  '/about/vision',
  '/about/leadership',
  '/about/founder',
  '/about/our-process',
  '/about/our-technology',
  '/contact',
  '/careers',
  '/get-a-quote',
  '/solutions',
  '/resources',
  '/articles',
  '/guides',
  '/case-studies',
  '/portfolio',
  '/blog',
  '/faqs',
  '/glossary',
  '/knowledge-center',
  '/news',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
  '/disclaimer',
];

export const PRODUCT_SITEMAP_PAGES = [
  '/products',
  '/products/qiffie',
  '/products/qiffie/features',
  '/products/qiffie/how-it-works',
  '/products/qiffie/roadmap',
  '/products/qiffie/faq',
  '/products/qiffie/updates',
];

export const INDUSTRY_SITEMAP_PAGES = [
  '/industries',
  '/industries/ecommerce',
  '/industries/healthcare',
  '/industries/real-estate',
  '/industries/logistics',
  '/industries/education',
  '/industries/retail',
  '/industries/startups',
  '/industries/professional-services',
];

export const LOCATION_SITEMAP_PAGES = [
  '/locations/usa',
  '/locations/uk',
  '/locations/canada',
  '/locations/australia',
];
