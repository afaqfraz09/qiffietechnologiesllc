export interface IndustryPageData {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  challenges: { title: string; detail: string }[];
  solutions: { title: string; detail: string; serviceHref: string; serviceLabel: string }[];
  architectureFocus: string[];
  complianceAndTrust: string[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
}

export interface LocationPageData {
  slug: string;
  country: string;
  regionLabel: string;
  headline: string;
  summary: string;
  marketContext: string[];
  deliveryApproach: { title: string; detail: string }[];
  focusServices: { title: string; description: string; href: string }[];
  timeZoneNote: string;
  faqs: { question: string; answer: string }[];
}

export interface GlossaryTerm {
  term: string;
  category: 'Web Engineering' | 'SEO' | 'Paid Media' | 'Merchant Center' | 'SaaS';
  definition: string;
  relatedPath: string;
}

export interface ResourceGuide {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  summary: string;
  sections: { heading: string; content: string }[];
  relatedServicePath: string;
  relatedServiceLabel: string;
}

export interface CompanyNewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  href?: string;
}

export const INDUSTRIES_DATA: IndustryPageData[] = [
  {
    slug: 'ecommerce',
    name: 'E-commerce & Direct-to-Consumer',
    tagline: 'Storefronts, feed health, and full-funnel acquisition engineered for margin and conversion.',
    summary:
      'Modern commerce brands operate across storefront speed, search visibility, paid shopping feeds, and retention. Qiffie Technologies LLC unifies engineering, technical SEO, Google Merchant Center governance, and paid media so technical bottlenecks never erode advertising spend.',
    challenges: [
      {
        title: 'Slow Product & Collection Pages',
        detail: 'Heavy third-party scripts and unoptimized media delay interaction and hurt mobile conversion rates across high-intent traffic.',
      },
      {
        title: 'Merchant Center Disapprovals',
        detail: 'Feed attribute mismatches, missing return policies, or pricing discrepancies halt Google Shopping delivery unexpectedly.',
      },
      {
        title: 'Fragmented Channel Measurement',
        detail: 'Disconnected analytics across Meta Ads, Google Search, and organic traffic make it difficult to allocate budget accurately.',
      },
    ],
    solutions: [
      {
        title: 'E-commerce Storefront Engineering',
        detail: 'Fast, maintainable storefronts with clean checkout flows, structured product schema, and scalable variant handling.',
        serviceHref: '/services/ecommerce-development',
        serviceLabel: 'E-commerce Development',
      },
      {
        title: 'E-commerce SEO Architecture',
        detail: 'Crawlable faceted navigation, canonical governance, and intent-aligned category pages that compound organic demand.',
        serviceHref: '/services/ecommerce-seo',
        serviceLabel: 'E-commerce SEO',
      },
      {
        title: 'Merchant Center & Feed Optimization',
        detail: 'Structured product attributes, policy compliance audits, suspension recovery workflows, and Performance Max feed segmentation.',
        serviceHref: '/services/product-feed-optimization',
        serviceLabel: 'Product Feed Optimization',
      },
    ],
    architectureFocus: [
      'Core Web Vitals budgets across PDP, PLP, and cart templates',
      'Clean server-side and client-side event tracking for checkout milestones',
      'Automated XML sitemap segmentation for active catalog SKUs',
      'Structured Product, Offer, and Breadcrumb JSON-LD markup',
    ],
    complianceAndTrust: [
      'Transparent shipping, refund, and contact policy architecture for ad platform review',
      'Accessible checkout forms aligned with modern usability standards',
      'Least-privilege third-party script governance',
    ],
    faqs: [
      {
        question: 'Can you fix both our Merchant Center feed and storefront UX together?',
        answer: 'Yes. Many Merchant Center suspensions stem from storefront inconsistencies such as policy clarity, checkout transparency, or structured data mismatch. Addressing engineering and feed operations together reduces repeat issues.',
      },
      {
        question: 'Which commerce platforms do you work with?',
        answer: 'We engineer custom React and Node.js commerce architectures as well as structured WordPress/WooCommerce builds, selecting the approach that fits catalog size and operational needs.',
      },
    ],
    relatedServices: ['ecommerce-development', 'ecommerce-seo', 'google-merchant-center', 'google-shopping-ads'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Wellness',
    tagline: 'Accessible, trustworthy digital experiences designed for patient clarity and local discoverability.',
    summary:
      'Healthcare organizations require clear information architecture, dependable uptime, accessible interfaces, and local search visibility so patients can evaluate services and schedule inquiries with confidence.',
    challenges: [
      {
        title: 'Confusing Service Navigation',
        detail: 'Patients often struggle to locate specialty care, practitioner credentials, insurance notes, and booking pathways on mobile devices.',
      },
      {
        title: 'Local Search Fragmentation',
        detail: 'Multi-location clinics need consistent NAP citations, location-specific pages, and clear structured markup to appear accurately in local search.',
      },
      {
        title: 'Strict Policy & Ad Review Requirements',
        detail: 'Paid campaigns in healthcare require careful landing-page compliance, clear disclaimers, and respectful messaging standards.',
      },
    ],
    solutions: [
      {
        title: 'Accessible Web Engineering',
        detail: 'Mobile-first websites with semantic HTML, legible typography, and straightforward appointment request workflows.',
        serviceHref: '/services/website-development',
        serviceLabel: 'Website Development',
      },
      {
        title: 'Local SEO for Clinics & Practices',
        detail: 'Structured location pages, local schema, citation hygiene, and content frameworks covering patient questions responsibly.',
        serviceHref: '/services/local-seo',
        serviceLabel: 'Local SEO',
      },
      {
        title: 'Compliant Search Acquisition',
        detail: 'High-intent Google Search campaigns mapped directly to clear, policy-aligned treatment landing pages.',
        serviceHref: '/services/google-search-ads',
        serviceLabel: 'Google Search Ads',
      },
    ],
    architectureFocus: [
      'Readable typography, keyboard-accessible forms, and strong contrast ratios',
      'Minimal inquiry data collection with clear privacy disclosures',
      'Fast page loads on cellular mobile connections',
      'Structured organization and local service schema',
    ],
    complianceAndTrust: [
      'Clear non-diagnostic content framing and disclaimer structures',
      'No unnecessary client-side storage of sensitive inquiry payloads',
      'Policy-first advertising copy review before campaign launch',
    ],
    faqs: [
      {
        question: 'Do you build websites for multi-location clinics?',
        answer: 'Yes. We design scalable location page templates with unique regional content, clean internal linking, and structured local metadata.',
      },
      {
        question: 'How should healthcare teams handle inquiry forms?',
        answer: 'We recommend keeping initial web inquiry forms concise—capturing scheduling preferences and contact details—while routing protected health records into dedicated clinical systems.',
      },
    ],
    relatedServices: ['website-development', 'local-seo', 'technical-seo', 'google-search-ads'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate & Property',
    tagline: 'Search-ready property platforms and high-intent buyer acquisition systems.',
    summary:
      'Real estate brokerages, developers, and property management groups rely on crisp visual presentation, reliable search filtering, local market authority, and disciplined lead routing.',
    challenges: [
      {
        title: 'High-Intent Lead Drop-off',
        detail: 'Property inquiries stall when listing pages load slowly or lack straightforward tour scheduling and agent contact pathways.',
      },
      {
        title: 'Duplicate Listing URLs',
        detail: 'Filter parameters and expired listings frequently create crawl waste and dilute organic search authority.',
      },
      {
        title: 'Rising Paid Media Costs',
        detail: 'Broad targeting wastes budget on unqualified browsers instead of serious buyers, tenants, or investors.',
      },
    ],
    solutions: [
      {
        title: 'Custom Web Applications & Portals',
        detail: 'Responsive listing directories, neighborhood hubs, and structured CRM lead capture workflows.',
        serviceHref: '/services/web-application-development',
        serviceLabel: 'Web Application Development',
      },
      {
        title: 'Local & Technical SEO',
        detail: 'Canonical strategy for filtered views, clean URL hierarchies for communities, and lifecycle handling for sold properties.',
        serviceHref: '/services/technical-seo',
        serviceLabel: 'Technical SEO',
      },
      {
        title: 'Search & Meta Lead Generation',
        detail: 'Intent-segmented campaigns linking neighborhood searchers directly to tailored property inquiry pages.',
        serviceHref: '/services/meta-ads',
        serviceLabel: 'Meta Ads',
      },
    ],
    architectureFocus: [
      'Optimized high-resolution property imagery with aspect-ratio stability',
      'Clean location taxonomy for cities, districts, and property categories',
      'Instant inquiry capture piped cleanly into sales dashboards',
      'Zero-flicker filtering and mobile map/list ergonomics',
    ],
    complianceAndTrust: [
      'Clear brokerage disclosure footers and contact attribution',
      'Accurate listing availability states and archival rules',
      'Consent-friendly lead form disclosures',
    ],
    faqs: [
      {
        question: 'How do you handle sold or off-market property pages for SEO?',
        answer: 'Rather than leaving broken links or blindly redirecting everything home, we establish lifecycle rules—retaining evergreen neighborhood value or issuing explicit redirects where appropriate.',
      },
      {
        question: 'Can lead forms route inquiries to our CRM?',
        answer: 'Yes. Every form submission is captured cleanly in structured storage with clear source attribution and notification hooks.',
      },
    ],
    relatedServices: ['custom-website-development', 'local-seo', 'google-search-ads', 'meta-ads'],
  },
  {
    slug: 'logistics',
    name: 'Logistics & Supply Chain',
    tagline: 'Enterprise web platforms and B2B demand systems for freight, warehousing, and distribution.',
    summary:
      'Logistics providers win enterprise contracts by demonstrating operational reliability, lane coverage, integration readiness, and clear quote request pathways online.',
    challenges: [
      {
        title: 'Outdated Digital Positioning',
        detail: 'Legacy brochure websites fail to reflect modern tracking capabilities, compliance standards, and international reach.',
      },
      {
        title: 'Complex Service Explanations',
        detail: 'Freight forwarding, customs brokerage, and warehousing services need distinct, scannable pages for procurement teams.',
      },
      {
        title: 'Unstructured RFQ Workflows',
        detail: 'Generic contact forms miss lane origin, destination, volume, and timeline data needed for fast quoting.',
      },
    ],
    solutions: [
      {
        title: 'Enterprise Website Redesign',
        detail: 'Clear service architecture, capability documentation, and modern visual credibility for B2B buyers.',
        serviceHref: '/services/website-redesign',
        serviceLabel: 'Website Redesign',
      },
      {
        title: 'International & Technical SEO',
        detail: 'Region-aware service coverage pages and clean semantic structure supporting global procurement searches.',
        serviceHref: '/services/international-seo',
        serviceLabel: 'International SEO',
      },
      {
        title: 'B2B Search Acquisition',
        detail: 'Focused Google Search campaigns targeting commercial logistics terms with structured quote request pages.',
        serviceHref: '/services/google-ads',
        serviceLabel: 'Google Ads',
      },
    ],
    architectureFocus: [
      'Modular service and lane taxonomy built for scalable expansion',
      'Structured RFQ scoping forms with clean CRM ingestion',
      'High availability and minimal client-side JavaScript overhead',
      'Comprehensive breadcrumb and schema markup',
    ],
    complianceAndTrust: [
      'Clear company identity, terms, and documentation downloads',
      'Role-protected internal dashboards and data handling',
      'Transparent inquiry response expectations',
    ],
    faqs: [
      {
        question: 'Can you rebuild our legacy logistics site without losing search rankings?',
        answer: 'Yes. We map every existing URL, preserve high-value content, deploy explicit 301 redirects where URLs change, and validate canonical and sitemap coverage before launch.',
      },
      {
        question: 'Do you support regional targeting across multiple countries?',
        answer: 'Yes. We design clean international site structures covering North America, the UK, Australia, and other commercial hubs with accurate regional metadata.',
      },
    ],
    relatedServices: ['website-redesign', 'web-application-development', 'international-seo', 'google-search-ads'],
  },
  {
    slug: 'education',
    name: 'Education & EdTech',
    tagline: 'Clear enrollment pathways, course discovery, and scalable learning platforms.',
    summary:
      'Universities, training academies, and EdTech companies need structured content hierarchies, accessible reading experiences, and sustainable enrollment acquisition across search and social channels.',
    challenges: [
      {
        title: 'Disorganized Program Catalogs',
        detail: 'Prospective learners leave quickly when curriculum outlines, prerequisites, schedules, and tuition inquiries are buried.',
      },
      {
        title: 'Slow Content Operations',
        detail: 'Academic and marketing teams need reliable CMS workflows to publish guides, updates, and cohort dates without developer bottlenecks.',
      },
      {
        title: 'Inefficient Enrollment Spend',
        detail: 'Paid social and search campaigns lose efficiency when ads send learners to generic homepages instead of program-specific landing experiences.',
      },
    ],
    solutions: [
      {
        title: 'Custom Web & Portal Development',
        detail: 'Fast, maintainable web platforms with structured program templates and CMS publishing workflows.',
        serviceHref: '/services/saas-development',
        serviceLabel: 'SaaS Development',
      },
      {
        title: 'Knowledge & SEO Architecture',
        detail: 'Editorial hubs, glossary structures, and on-page SEO frameworks capturing learners at every research stage.',
        serviceHref: '/services/on-page-seo',
        serviceLabel: 'On-Page SEO',
      },
      {
        title: 'Paid Enrollment Campaigns',
        detail: 'Segmented Google Search, YouTube, and Meta campaigns paired with program-specific inquiry flows.',
        serviceHref: '/services/youtube-ads',
        serviceLabel: 'YouTube Ads',
      },
    ],
    architectureFocus: [
      'Readable long-form typography and mobile-first course outlines',
      'CMS block workflows with draft, preview, and scheduled publishing',
      'Structured FAQ and Breadcrumb schema for educational resources',
      'Clean enrollment inquiry routing with program attribution',
    ],
    complianceAndTrust: [
      'Clear privacy policies and straightforward inquiry consent',
      'Accessible navigation and semantic heading order across all guides',
      'Transparent cohort details without misleading urgency claims',
    ],
    faqs: [
      {
        question: 'Can internal staff publish new courses and guides safely?',
        answer: 'Yes. Our CMS architecture supports structured content blocks, draft previews, SEO checks, and sitemap control so teams can publish confidently.',
      },
      {
        question: 'Do you help improve organic visibility for educational guides?',
        answer: 'Yes. We combine technical SEO hygiene, topic clustering, clear heading structures, and strong internal linking to build durable organic discovery.',
      },
    ],
    relatedServices: ['web-application-development', 'on-page-seo', 'youtube-ads', 'instagram-ads'],
  },
  {
    slug: 'retail',
    name: 'Multi-Channel Retail',
    tagline: 'Cohesive brand presentation across web, local storefronts, and shopping feeds.',
    summary:
      'Established retailers balance physical foot traffic, online catalogs, seasonal promotions, and brand consistency. We engineer dependable digital infrastructure paired with clean acquisition workflows.',
    challenges: [
      {
        title: 'Inconsistent Brand & Catalog Experience',
        detail: 'Discrepancies between online inventory, store hours, pricing, and promotional ads erode buyer trust.',
      },
      {
        title: 'Seasonal Campaign Bottlenecks',
        detail: 'Updating landing pages, banners, and shopping feeds manually slows execution during key commercial windows.',
      },
      {
        title: 'Feed Disapprovals & Suspension Risk',
        detail: 'Policy changes on Google Merchant Center require continuous feed hygiene and landing-page verification.',
      },
    ],
    solutions: [
      {
        title: 'Performance-First Retail Websites',
        detail: 'Fast, responsive storefronts and brand hubs engineered to scale cleanly across seasonal traffic.',
        serviceHref: '/services/website-speed-optimization',
        serviceLabel: 'Website Speed Optimization',
      },
      {
        title: 'Google Merchant Center Governance',
        detail: 'Ongoing setup, feed validation, policy readiness, and recovery workflows for retail catalogs.',
        serviceHref: '/services/merchant-center-setup',
        serviceLabel: 'Merchant Center Setup',
      },
      {
        title: 'Local & Shopping Acquisition',
        detail: 'Combined local search optimization and Google Shopping campaigns aligned to retail margin priorities.',
        serviceHref: '/services/local-seo',
        serviceLabel: 'Local SEO',
      },
    ],
    architectureFocus: [
      'Modular campaign landing sections reusable across seasonal launches',
      'Clean product taxonomy synced with feed attributes',
      'Optimized image delivery and layout stability on mobile',
      'Segmented sitemaps for brand pages, catalogs, and guides',
    ],
    complianceAndTrust: [
      'Verified contact details, return windows, and store locations',
      'Consistent pricing between structured data, feeds, and checkout',
      'Ongoing maintenance and uptime discipline',
    ],
    faqs: [
      {
        question: 'Can you help both online and physical store discovery?',
        answer: 'Yes. We pair structured location pages and local SEO signals with online catalog and Merchant Center feed optimization.',
      },
      {
        question: 'How do you prepare retail sites for peak seasonal traffic?',
        answer: 'We optimize rendering budgets, audit caching and media assets, streamline checkout paths, and verify monitoring before major promotions.',
      },
    ],
    relatedServices: ['ecommerce-development', 'website-speed-optimization', 'google-merchant-center', 'local-seo'],
  },
  {
    slug: 'startups',
    name: 'Startups & SaaS Founders',
    tagline: 'Product-grade engineering, launch readiness, and disciplined early-stage growth.',
    summary:
      'High-growth startups need clean architecture that ships quickly without forcing an expensive rewrite six months later. Qiffie Technologies LLC partners with founders from initial web presence through SaaS product engineering and search-driven customer acquisition.',
    challenges: [
      {
        title: 'Generic Launch Templates',
        detail: 'Cookie-cutter templates make technical startups indistinguishable and fail to explain product workflows clearly to buyers.',
      },
      {
        title: 'Technical Debt in Early Builds',
        detail: 'Rushed prototypes struggle when onboarding enterprise buyers, managing roles, or scaling CMS and SEO content.',
      },
      {
        title: 'Unfocused Growth Experiments',
        detail: 'Spending heavily on ads before landing pages, messaging, and technical tracking are sound burns early runway.',
      },
    ],
    solutions: [
      {
        title: 'SaaS & Web Application Engineering',
        detail: 'Production TypeScript architectures with modular components, cloud data layers, and clean role-based admin systems.',
        serviceHref: '/services/saas-development',
        serviceLabel: 'SaaS Development',
      },
      {
        title: 'Enterprise-Grade Marketing Sites',
        detail: 'Distinctive positioning, clear product documentation, and scalable SEO routes ready to grow with your team.',
        serviceHref: '/services/custom-website-development',
        serviceLabel: 'Custom Website Development',
      },
      {
        title: 'Search & Paid Validation',
        detail: 'Targeted Google Search and SEO content foundations designed to capture active problem-aware buyers.',
        serviceHref: '/services/seo',
        serviceLabel: 'SEO Services',
      },
    ],
    architectureFocus: [
      'Clean TypeScript component libraries designed for long-term maintainability',
      'Firestore/cloud data models with explicit schema boundaries',
      'Fast iterative release pipelines without bloat',
      'Built-in technical SEO, sitemaps, and editorial publishing workflows',
    ],
    complianceAndTrust: [
      'Direct founder-aligned product governance under Qiffie Technologies LLC',
      'Clean code ownership and straightforward documentation',
      'Honest scope phasing around genuine product milestones',
    ],
    faqs: [
      {
        question: 'Should a startup build a custom site or use a template?',
        answer: 'For early validation, lean scope is wise; however, a clean custom component architecture gives you speed, distinctive positioning, and room to grow without rewriting later.',
      },
      {
        question: 'Can you help us with both the marketing website and the SaaS platform?',
        answer: 'Yes. We engineer public web experiences, product documentation routes, and internal/customer SaaS applications under one coherent design system.',
      },
    ],
    relatedServices: ['saas-development', 'web-application-development', 'custom-website-development', 'seo'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services & B2B',
    tagline: 'Editorial authority, credibility-first web design, and consultative lead generation.',
    summary:
      'Consulting firms, legal practices, accounting groups, and advisory agencies sell trust and expertise. Their digital presence must communicate clarity, methodology, and competence without gimmicks or clutter.',
    challenges: [
      {
        title: 'Weak Online Differentiation',
        detail: 'Generic stock visuals and vague copy fail to articulate domain expertise, governance standards, and service depth.',
      },
      {
        title: 'Unstructured Thought Leadership',
        detail: 'Insights, guides, and FAQs are often buried in flat archives without internal linking to relevant service pages.',
      },
      {
        title: 'Low-Quality Inquiry Submissions',
        detail: 'Forms lacking scoping context create manual back-and-forth before teams can evaluate project fit.',
      },
    ],
    solutions: [
      {
        title: 'Editorial Web Design & Development',
        detail: 'Restrained, publication-grade typography and deep individual service pages engineered for B2B evaluation.',
        serviceHref: '/services/website-development',
        serviceLabel: 'Website Development',
      },
      {
        title: 'Authority-Driven SEO & Content',
        detail: 'Topic-clustered guides, FAQ systems, and clean technical structure turning expertise into sustainable search equity.',
        serviceHref: '/services/technical-seo',
        serviceLabel: 'Technical SEO',
      },
      {
        title: 'Structured Quote & Consultation Flows',
        detail: 'Dedicated scoping pages collecting objectives, timeline, and service scope cleanly inside your admin CRM.',
        serviceHref: '/services/google-search-ads',
        serviceLabel: 'Google Search Ads',
      },
    ],
    architectureFocus: [
      'Deep individual service pages with logical H1/H2/H3 structure',
      'Clean leadership and company profile architecture',
      'Authoritative editorial templates with Breadcrumb and Article schema',
      'Fast, distraction-free reading experience on desktop and mobile',
    ],
    complianceAndTrust: [
      'Clear legal terms, privacy policies, and disclaimer routes',
      'Authentic company identity with zero fabricated awards or metrics',
      'Reliable inquiry handling and maintenance retainers',
    ],
    faqs: [
      {
        question: 'How do you structure a consulting website for SEO?',
        answer: 'We separate each core practice area into a dedicated long-form page supported by helpful guides, FAQs, and contextual internal links rather than compressing everything into one homepage.',
      },
      {
        question: 'Can our team update articles and leadership bios ourselves?',
        answer: 'Yes. The built-in admin workspace supports managing insights, portfolio entries, custom CMS pages, contact details, and redirects directly.',
      },
    ],
    relatedServices: ['website-development', 'website-redesign', 'seo', 'website-maintenance'],
  },
];

export const LOCATIONS_DATA: LocationPageData[] = [
  {
    slug: 'usa',
    country: 'United States',
    regionLabel: 'North America',
    headline: 'Digital engineering and growth architecture for US-based organizations.',
    summary:
      'Qiffie Technologies LLC supports US startups, mid-market firms, and e-commerce operators with dedicated web engineering, technical SEO, paid search, and Google Merchant Center governance.',
    marketContext: [
      'High-competition national and regional search landscapes requiring deep service architecture and clean technical SEO.',
      'Strict expectations around Core Web Vitals, accessibility, checkout clarity, and mobile responsiveness.',
      'Mature paid media auctions across Google Search, Performance Max, and Meta Ads where landing-page quality protects return on spend.',
    ],
    deliveryApproach: [
      {
        title: 'Direct Scope & Documentation',
        detail: 'Clear written architecture plans, URL migration maps, and milestone delivery schedules before engineering begins.',
      },
      {
        title: 'Conversion & Feed Readiness',
        detail: 'Storefronts and service sites aligned with US consumer policy expectations, return transparency, and Google Merchant Center standards.',
      },
      {
        title: 'Ongoing Optimization',
        detail: 'Structured technical maintenance, SEO auditing, and editorial publishing workflows built for long-term search equity.',
      },
    ],
    focusServices: [
      { title: 'Website Development', description: 'Custom React, web app, and enterprise marketing architectures.', href: '/services/website-development' },
      { title: 'Technical & Local SEO', description: 'Clean crawling, multi-location SEO, and semantic structure.', href: '/services/technical-seo' },
      { title: 'Google Ads & Shopping', description: 'High-intent Search, PMax, and Merchant Center execution.', href: '/services/google-merchant-center' },
    ],
    timeZoneNote: 'Remote delivery structured with overlapping collaboration windows across US Eastern, Central, and Pacific business hours.',
    faqs: [
      {
        question: 'Do you work with companies across all US states?',
        answer: 'Yes. We partner remotely with organizations nationwide—from regional service providers to national e-commerce and SaaS companies.',
      },
      {
        question: 'How do we start a project from the United States?',
        answer: 'Submit your objectives via our Get a Quote page or email inquiry@qiffie.com to arrange an initial architecture and scope review.',
      },
    ],
  },
  {
    slug: 'uk',
    country: 'United Kingdom',
    regionLabel: 'Europe & UK',
    headline: 'Web engineering, SEO, and paid acquisition for UK businesses.',
    summary:
      'From London-based professional firms to UK-wide retail and technology brands, Qiffie Technologies LLC delivers maintainable web platforms, disciplined search visibility, and structured paid acquisition.',
    marketContext: [
      'Discerning B2B and retail audiences who value clear typography, concise positioning, and transparent company information.',
      'Strong sensitivity to privacy disclosures, cookie transparency, and clean user consent practices.',
      'Competitive commercial search terms across fintech, property, professional services, and direct-to-consumer e-commerce.',
    ],
    deliveryApproach: [
      {
        title: 'Editorial Restraint & Clarity',
        detail: 'Interfaces grounded in measured whitespace, clear pricing/inquiry language, and trustworthy company documentation.',
      },
      {
        title: 'Search & International Readiness',
        detail: 'Accurate canonical URLs, clean metadata, British/regional terminology alignment, and segmented XML sitemaps.',
      },
      {
        title: 'Platform & Feed Hygiene',
        detail: 'Continuous Google Merchant Center compliance checks and landing-page alignment for UK retail catalogs.',
      },
    ],
    focusServices: [
      { title: 'Website Redesign', description: 'Modernize legacy corporate sites with zero SEO equity loss.', href: '/services/website-redesign' },
      { title: 'E-commerce SEO', description: 'Clean category architecture and structured product data.', href: '/services/ecommerce-seo' },
      { title: 'Meta & Search Ads', description: 'Full-funnel paid acquisition aligned to verified margins.', href: '/services/google-ads' },
    ],
    timeZoneNote: 'Collaboration scheduled cleanly with GMT/BST business hours for sprint reviews and strategic check-ins.',
    faqs: [
      {
        question: 'Can you align website copy and SEO terms with UK English?',
        answer: 'Yes. Keyword targeting, page copy, metadata, and structured policy documents can be tailored specifically for UK search intent and spelling conventions.',
      },
      {
        question: 'Do you include cookie and privacy policy pages?',
        answer: 'Yes. Every enterprise web build includes structured Privacy Policy, Terms and Conditions, Cookie Policy, and Disclaimer routes.',
      },
    ],
  },
  {
    slug: 'canada',
    country: 'Canada',
    regionLabel: 'North America',
    headline: 'Scalable websites and search growth systems for Canadian enterprises.',
    summary:
      'Qiffie Technologies LLC collaborates with Canadian startups, service organizations, and multi-channel retailers to design resilient web platforms and sustainable organic and paid acquisition.',
    marketContext: [
      'Regional diversity across Toronto, Vancouver, Montreal, Calgary, and cross-border North American markets.',
      'Growing demand for fast, mobile-ready websites serving both domestic and US-bound buyers.',
      'Strong opportunity for structured content hubs and international SEO separating Canadian and US intent cleanly.',
    ],
    deliveryApproach: [
      {
        title: 'Cross-Border URL Architecture',
        detail: 'Clean regional page structures preventing duplicate content between Canadian and US service lines.',
      },
      {
        title: 'Maintainable Engineering',
        detail: 'Component-driven builds with accessible design systems and streamlined CMS editing.',
      },
      {
        title: 'Full-Funnel Acquisition',
        detail: 'Coordinated Google Search, Shopping feeds, and Meta Ads tailored to realistic regional demand.',
      },
    ],
    focusServices: [
      { title: 'SaaS Development', description: 'Modern web apps and product platforms engineered for scale.', href: '/services/saas-development' },
      { title: 'International SEO', description: 'Structured multi-region indexing and canonical clarity.', href: '/services/international-seo' },
      { title: 'Performance Max', description: 'Feed-led Google campaigns grounded in clean conversion data.', href: '/services/performance-max' },
    ],
    timeZoneNote: 'Aligned with Canadian Eastern, Mountain, and Pacific working hours for responsive communication.',
    faqs: [
      {
        question: 'Can you support businesses selling to both Canada and the United States?',
        answer: 'Yes. We structure regional pages, currency/policy notes, and SEO canonical strategies carefully so each market ranks without cannibalization.',
      },
      {
        question: 'Are ongoing maintenance retainers available?',
        answer: 'Yes. Our Website Maintenance service covers performance tuning, updates, technical SEO health checks, and incremental feature work.',
      },
    ],
  },
  {
    slug: 'australia',
    country: 'Australia',
    regionLabel: 'Asia-Pacific',
    headline: 'High-performance web platforms and search strategy for Australian brands.',
    summary:
      'We partner with Australian e-commerce merchants, service firms, and technology founders to build clear, fast digital properties supported by rigorous technical SEO and paid media operations.',
    marketContext: [
      'High mobile browsing share making responsive layout quality and page-speed optimization critical.',
      'Tightly competitive metropolitan service markets across Sydney, Melbourne, Brisbane, Perth, and Adelaide.',
      'Strong reliance on Google Shopping and local search visibility for retail and service-area discovery.',
    ],
    deliveryApproach: [
      {
        title: 'Speed-First Engineering',
        detail: 'Lean bundles, optimized media delivery, and stable layouts built to load quickly across mobile networks.',
      },
      {
        title: 'Local & National SEO',
        detail: 'Clear service pages paired with structured local signals and helpful long-form buyer guides.',
      },
      {
        title: 'Merchant Center Discipline',
        detail: 'Feed optimization and policy auditing supporting reliable Google Shopping performance in Australia.',
      },
    ],
    focusServices: [
      { title: 'Website Speed Optimization', description: 'Targeted Core Web Vitals and runtime optimization.', href: '/services/website-speed-optimization' },
      { title: 'Google Merchant Center', description: 'Setup, suspension recovery, and feed governance.', href: '/services/merchant-center-suspension' },
      { title: 'Local SEO', description: 'City-level discoverability and structured local metadata.', href: '/services/local-seo' },
    ],
    timeZoneNote: 'Asynchronous documentation paired with scheduled review windows compatible with AEST/AWST teams.',
    faqs: [
      {
        question: 'How do you manage time-zone differences with Australian teams?',
        answer: 'We pair concise written milestone updates and preview links with agreed live review windows so progress stays steady and transparent.',
      },
      {
        question: 'Can you audit an existing Australian e-commerce store?',
        answer: 'Yes. We conduct technical SEO audits, speed diagnostics, and Merchant Center feed reviews with prioritized remediation roadmaps.',
      },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Core Web Vitals',
    category: 'Web Engineering',
    definition: 'Google user-experience metrics measuring loading speed (LCP), visual stability (CLS), and interaction responsiveness (INP).',
    relatedPath: '/services/website-speed-optimization',
  },
  {
    term: 'Canonical URL',
    category: 'SEO',
    definition: 'The authoritative URL designated via a link rel="canonical" element to consolidate search signals and prevent duplicate-content confusion.',
    relatedPath: '/services/technical-seo',
  },
  {
    term: '301 Redirect',
    category: 'SEO',
    definition: 'A permanent HTTP redirect instructing browsers and search engines that a resource has moved to a new destination URL while preserving link equity.',
    relatedPath: '/services/website-redesign',
  },
  {
    term: 'XML Sitemap Index',
    category: 'SEO',
    definition: 'A master XML document referencing segmented child sitemaps (pages, services, blog, products, industries, locations) for efficient crawler discovery.',
    relatedPath: '/sitemap_index.xml',
  },
  {
    term: 'JSON-LD Structured Data',
    category: 'SEO',
    definition: 'JavaScript Object Notation for Linked Data embedded in HTML to explicitly describe organizations, services, articles, FAQs, and breadcrumbs to search engines.',
    relatedPath: '/services/seo-audit',
  },
  {
    term: 'Crawl Budget',
    category: 'SEO',
    definition: 'The volume and frequency of URLs search engine bots allocate to crawl on a domain, conserved by eliminating redirect chains, soft 404s, and duplicate URLs.',
    relatedPath: '/services/technical-seo',
  },
  {
    term: 'Performance Max (PMax)',
    category: 'Paid Media',
    definition: 'A goal-based Google Ads campaign type distributing assets and product feeds across Search, Shopping, Display, YouTube, Discover, and Maps.',
    relatedPath: '/services/performance-max',
  },
  {
    term: 'Search Intent',
    category: 'SEO',
    definition: 'The underlying objective behind a search query—informational, commercial investigation, navigational, or transactional—guiding page layout and copy.',
    relatedPath: '/services/on-page-seo',
  },
  {
    term: 'Misrepresentation Policy',
    category: 'Merchant Center',
    definition: 'A Google Merchant Center compliance policy evaluating whether business identity, pricing, shipping, contact details, and return policies are transparent and verifiable.',
    relatedPath: '/services/merchant-center-suspension',
  },
  {
    term: 'Product Feed Optimization',
    category: 'Merchant Center',
    definition: 'Structuring product titles, descriptions, GTINs, categories, custom labels, and imagery in Google Merchant Center to improve relevance and approval rates.',
    relatedPath: '/services/product-feed-optimization',
  },
  {
    term: 'Server-Side Architecture',
    category: 'Web Engineering',
    definition: 'Handling sensitive API keys, business logic, data validation, and integrations securely on the server rather than exposing secrets in browser bundles.',
    relatedPath: '/services/web-application-development',
  },
  {
    term: 'Single-Page vs Multi-Page Architecture',
    category: 'SaaS',
    definition: 'Choosing dedicated, indexable route hierarchies for public content and marketing pages while preserving fast interactive transitions inside application shells.',
    relatedPath: '/services/saas-development',
  },
];

export const RESOURCE_GUIDES: ResourceGuide[] = [
  {
    slug: 'enterprise-website-migration-checklist',
    title: 'Enterprise Website Redesign & URL Migration Checklist',
    category: 'Web Engineering & SEO',
    readingTime: '8 min read',
    summary: 'A structured framework for upgrading an existing website without dropping organic rankings, breaking legacy URLs, or creating redirect chains.',
    sections: [
      {
        heading: '1. Complete Existing Route & Asset Inventory',
        content: 'Catalog every live URL, title, meta description, canonical tag, backlink target, sitemap entry, form handler, and admin workflow before touching templates.',
      },
      {
        heading: '2. Explicit 1-to-1 Redirect Mapping',
        content: 'Where URLs evolve to match a cleaner taxonomy, map each legacy path directly to its closest equivalent destination with a single permanent 301 redirect. Never redirect every old URL to the homepage.',
      },
      {
        heading: '3. Technical QA Before Cutover',
        content: 'Verify single H1 structure per page, non-empty metadata, working inquiry capture, robots.txt accuracy, and segmented XML sitemap output containing only live canonical URLs.',
      },
    ],
    relatedServicePath: '/services/website-redesign',
    relatedServiceLabel: 'Website Redesign',
  },
  {
    slug: 'merchant-center-suspension-readiness',
    title: 'Google Merchant Center Policy & Suspension Recovery Guide',
    category: 'Google Merchant Center',
    readingTime: '7 min read',
    summary: 'How to align storefront transparency, contact disclosures, return policies, and product feed data before submitting a review request.',
    sections: [
      {
        heading: '1. Audit Business Identity & Policy Consistency',
        content: 'Ensure legal company name, active email, phone number, shipping timelines, and refund terms match identically across your footer, policy pages, checkout, and Merchant Center settings.',
      },
      {
        heading: '2. Validate Structured Data Against Feed Values',
        content: 'Pricing, currency, and stock availability rendered on product pages must match both Product JSON-LD markup and submitted feed attributes.',
      },
      {
        heading: '3. Request Review Only After Full Remediation',
        content: 'Submitting repeated premature appeals triggers cooldown periods. Complete storefront, policy, and feed checks first so a single thorough review succeeds.',
      },
    ],
    relatedServicePath: '/services/merchant-center-suspension',
    relatedServiceLabel: 'Suspension Recovery',
  },
  {
    slug: 'technical-seo-architecture-guide',
    title: 'Designing Clean Multi-Page Site Architecture for SEO',
    category: 'Technical SEO',
    readingTime: '6 min read',
    summary: 'Why separating distinct services, industries, locations, and guides into dedicated URLs improves both user comprehension and organic search performance.',
    sections: [
      {
        heading: '1. Give Every Core Intent Its Own URL',
        content: 'Bundling ten unrelated services onto a single homepage dilutes topical focus. Dedicated service pages allow accurate H1s, unique metadata, tailored FAQs, and contextual internal links.',
      },
      {
        heading: '2. Maintain Strict Heading Hierarchy',
        content: 'Use one primary H1 per page, follow logically with H2 and H3 sub-sections, and avoid styling arbitrary UI labels as headings.',
      },
      {
        heading: '3. Connect Content Through Editorial Hubs',
        content: 'Link glossary entries, guides, case studies, and service pages together naturally so visitors and search crawlers understand topic relationships.',
      },
    ],
    relatedServicePath: '/services/technical-seo',
    relatedServiceLabel: 'Technical SEO',
  },
];

export const COMPANY_NEWS: CompanyNewsItem[] = [
  {
    id: 'news-enterprise-platform-launch',
    date: '2026-12-24',
    category: 'Platform Upgrade',
    title: 'Qiffie Technologies LLC Launches Redesigned Multi-Page Digital Architecture',
    summary:
      'Expanded site architecture introducing 30+ dedicated service pages, Qiffie SaaS product documentation, regional hubs, segmented XML sitemaps, and an upgraded CMS with heading audits and redirect governance.',
    href: '/services',
  },
  {
    id: 'news-qiffie-saas-roadmap',
    date: '2026-12-10',
    category: 'Product',
    title: 'Published Qiffie SaaS Product Capabilities & Roadmap Documentation',
    summary:
      'Dedicated product pages now detail Qiffie platform features, operational workflows, development roadmap, and frequently asked questions.',
    href: '/products/qiffie',
  },
  {
    id: 'news-merchant-center-practice',
    date: '2026-11-22',
    category: 'Services',
    title: 'Expanded Google Merchant Center & Product Feed Optimization Practice',
    summary:
      'Dedicated workflows covering initial setup, policy readiness, suspension recovery, Shopping ads, and ongoing feed optimization for global retailers.',
    href: '/services/google-merchant-center',
  },
];

export const GLOBAL_FAQS: { category: string; question: string; answer: string }[] = [
  {
    category: 'Working With Qiffie',
    question: 'What does Qiffie Technologies LLC specialize in?',
    answer: 'We engineer custom websites, web applications, e-commerce platforms, and SaaS systems alongside technical SEO, Google Ads, Meta Ads, and Google Merchant Center operations.',
  },
  {
    category: 'Working With Qiffie',
    question: 'Who leads Qiffie Technologies LLC?',
    answer: 'Qiffie Technologies LLC was founded and is led by Afaq Fraz, focusing on structured engineering discipline, clear client communication, and long-term digital maintainability.',
  },
  {
    category: 'Working With Qiffie',
    question: 'Which international markets do you serve?',
    answer: 'We work remotely with organizations across the United States, United Kingdom, Canada, Australia, and other international commercial markets.',
  },
  {
    category: 'Engineering & Migration',
    question: 'Can you redesign our existing website without losing search visibility?',
    answer: 'Yes. We preserve existing high-value content and URLs wherever appropriate, implement explicit 301 redirects for modified URLs, and validate canonicals, metadata, and XML sitemaps.',
  },
  {
    category: 'Engineering & Migration',
    question: 'Will our team be able to edit pages, blog posts, and contact details?',
    answer: 'Yes. The built-in Admin CMS supports leads management, contact and social link editing, portfolio and blog publishing, custom block-based pages, redirects, editorial planning, and SEO audits.',
  },
  {
    category: 'Paid Media & Feeds',
    question: 'Do you manage both Google Ads and Meta Ads together?',
    answer: 'Yes. We run coordinated Search, Display, YouTube, Performance Max, Shopping, Facebook, and Instagram campaigns aligned with landing-page conversion quality.',
  },
  {
    category: 'Paid Media & Feeds',
    question: 'Can you help recover a suspended Google Merchant Center account?',
    answer: 'Yes. We perform structured policy, storefront transparency, checkout, schema, and feed audits to resolve underlying issues before guiding a formal review submission.',
  },
];
