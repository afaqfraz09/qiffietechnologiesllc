export interface CompanySubPageData {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  sections: {
    heading: string;
    body: string[];
    points?: { title: string; detail: string }[];
  }[];
  ctaHeading: string;
  ctaLabel: string;
  ctaPath: string;
}

export const COMPANY_PAGES: Record<string, CompanySubPageData> = {
  '/about': {
    slug: 'about',
    path: '/about',
    title: 'About Qiffie Technologies LLC',
    seoTitle: 'About Qiffie Technologies LLC | Engineering & Growth Partner',
    seoDescription:
      'Learn about Qiffie Technologies LLC, founded by Afaq Fraz — uniting custom web engineering, technical SEO, paid acquisition, and product development worldwide.',
    eyebrow: 'Company Profile',
    headline: 'A disciplined technology company built for durable digital performance.',
    lead: 'Qiffie Technologies LLC brings software engineering, search architecture, and performance marketing together under one roof — helping ambitious organizations replace fragmented vendor execution with coherent, maintainable growth systems.',
    sections: [
      {
        heading: 'Why our multidisciplinary model matters',
        body: [
          'Most businesses hire separate agencies for website design, SEO, Google Ads, Meta Ads, and Merchant Center compliance. Inevitably, each vendor optimizes a narrow slice while blaming the others when growth stalls: designers ship slow pages that hurt SEO, ad teams drive traffic to weak landing pages, and compliance updates fall between cracks.',
          'We built Qiffie Technologies LLC to remove that friction. Our teams think systemically across engineering, search visibility, paid acquisition, product feeds, and software development so every layer strengthens the next.',
        ],
        points: [
          { title: 'Engineering Rigor', detail: 'Every site, feed, and integration is built against clean architecture and measurable Core Web Vitals.' },
          { title: 'Search Accountability', detail: 'Technical SEO, URL hygiene, and honest editorial publishing are woven directly into delivery.' },
          { title: 'Commercial Alignment', detail: 'Creative, tracking, and media decisions optimize for qualified demand rather than vanity clicks.' },
          { title: 'Full Client Ownership', detail: 'Repositories, ad accounts, analytics, domains, and feeds remain strictly under your ownership.' },
        ],
      },
      {
        heading: 'Global perspective, grounded execution',
        body: [
          'Led by founder Afaq Fraz, Qiffie Technologies LLC serves organizations across the United States, United Kingdom, Canada, and Australia. We communicate clearly across time zones, document decisions thoroughly, and commit strictly to verifiable outcomes and transparent reporting.',
        ],
      },
    ],
    ctaHeading: 'Explore how we work together',
    ctaLabel: 'Start a Conversation',
    ctaPath: '/contact',
  },
  '/about/our-story': {
    slug: 'our-story',
    path: '/about/our-story',
    title: 'Our Story',
    seoTitle: 'Our Story | Qiffie Technologies LLC',
    seoDescription:
      'Discover why Afaq Fraz founded Qiffie Technologies LLC to bridge software engineering craft with accountable search and paid acquisition.',
    eyebrow: 'Our Story',
    headline: 'Built to close the gap between how websites are built and how businesses grow.',
    lead: 'Qiffie Technologies LLC began from a straightforward observation: businesses were investing heavily in digital projects that looked acceptable in presentations yet underperformed in real markets.',
    sections: [
      {
        heading: 'From fragmented execution to unified systems',
        body: [
          'Time and again, founders and marketing leaders came forward with the same story — an expensive redesign that broke years of SEO rankings, a Merchant Center account suspended after launch due to missing policy clarity, or Google Ads budgets wasted sending high-intent buyers to sluggish template pages.',
          'Rather than launching another narrow tactical agency, Afaq Fraz shaped Qiffie Technologies LLC around a broader discipline: design, engineer, optimize, and scale digital assets as one connected system.',
        ],
      },
      {
        heading: 'Building our own software alongside client work',
        body: [
          'That philosophy also led us to invest in the Qiffie SaaS platform — translating real operational lessons from managing web platforms, SEO architectures, and acquisition systems into practical first-party software.',
          'Today, our focus remains deliberately unchanged: prioritize clarity over hype, maintainable code over shortcuts, and genuine client trust over short-term vanity metrics.',
        ],
      },
    ],
    ctaHeading: 'Read the founder perspective',
    ctaLabel: 'Meet Afaq Fraz',
    ctaPath: '/about/founder',
  },
  '/about/mission': {
    slug: 'mission',
    path: '/about/mission',
    title: 'Our Mission',
    seoTitle: 'Our Mission | Qiffie Technologies LLC',
    seoDescription:
      'Our mission is to engineer fast, accessible, search-ready digital platforms and accountable growth systems that help organizations compound value.',
    eyebrow: 'Mission',
    headline: 'Engineer digital foundations that earn trust and compound in value.',
    lead: 'We exist to replace fragile templates, opaque retainers, and inflated promises with clean engineering, honest SEO, compliant commerce infrastructure, and disciplined acquisition.',
    sections: [
      {
        heading: 'Three commitments guiding every engagement',
        body: ['A mission statement only carries meaning when it governs daily technical and editorial decisions inside the company.'],
        points: [
          { title: 'Build for Ownership', detail: 'Deliver documented codebases, accounts, and data structures your organization truly controls.' },
          { title: 'Communicate Plainly', detail: 'Report real constraints, honest timelines, and verifiable progress without buzzwords or fabricated metrics.' },
          { title: 'Respect Every User', detail: 'Prioritize fast load times, clear typography, accessibility, and privacy across every device and market.' },
        ],
      },
    ],
    ctaHeading: 'Ready to align on your roadmap?',
    ctaLabel: 'Get a Quote',
    ctaPath: '/get-a-quote',
  },
  '/about/vision': {
    slug: 'vision',
    path: '/about/vision',
    title: 'Our Vision',
    seoTitle: 'Our Vision | Qiffie Technologies LLC',
    seoDescription:
      'The long-term vision of Qiffie Technologies LLC across international digital engineering, accountable growth, and first-party SaaS products.',
    eyebrow: 'Vision',
    headline: 'Become the trusted engineering and growth partner for modern global operators.',
    lead: 'We envision a digital landscape where businesses of every serious ambition have access to the same structural rigor, editorial clarity, and product quality historically reserved for the largest technology companies.',
    sections: [
      {
        heading: 'Where Qiffie Technologies LLC is heading',
        body: [
          'Our long-term roadmap unites two complementary pillars: an international services practice executing high-craft websites, applications, SEO, and paid media; and the Qiffie SaaS platform codifying operational visibility and workflow discipline into scalable software.',
          'Across the United States, United Kingdom, Canada, and Australia, we continue deepening our practice areas, expanding our 100-article research library, and refining reusable engineering foundations.',
        ],
      },
    ],
    ctaHeading: 'Discover the Qiffie platform vision',
    ctaLabel: 'Explore Qiffie Product',
    ctaPath: '/products/qiffie',
  },
  '/about/leadership': {
    slug: 'leadership',
    path: '/about/leadership',
    title: 'Leadership',
    seoTitle: 'Leadership | Qiffie Technologies LLC',
    seoDescription:
      'Meet the leadership and practice structure guiding engineering, SEO, paid acquisition, and product development at Qiffie Technologies LLC.',
    eyebrow: 'Leadership',
    headline: 'Accountable leadership across engineering, search, acquisition, and product.',
    lead: 'Projects succeed when senior practitioners stay directly involved in architecture, review gates, and client communication — not handed off entirely after a sales call.',
    sections: [
      {
        heading: 'Practice leadership structure',
        body: [
          'Under Founder and CEO Afaq Fraz, Qiffie Technologies LLC organizes delivery across focused senior practices that collaborate closely on every multi-discipline engagement.',
        ],
        points: [
          { title: 'Executive & Product Direction', detail: 'Led by Afaq Fraz — overseeing client strategy, architectural standards, and the Qiffie SaaS product roadmap.' },
          { title: 'Web & Software Engineering Practice', detail: 'Owning frontend systems, custom web applications, performance tuning, and CMS governance.' },
          { title: 'Technical SEO & Content Practice', detail: 'Managing crawlability, site architecture, schema, sitemaps, and our editorial review program.' },
          { title: 'Paid Media & Merchant Center Practice', detail: 'Governing Google Ads, Meta Ads, feed enrichment, tracking integrity, and compliance.' },
        ],
      },
    ],
    ctaHeading: 'Connect directly with our leadership',
    ctaLabel: 'Read Founder Profile',
    ctaPath: '/about/founder',
  },
  '/about/founder': {
    slug: 'founder',
    path: '/about/founder',
    title: 'Afaq Fraz — Founder & CEO',
    seoTitle: 'Afaq Fraz, Founder & CEO | Qiffie Technologies LLC',
    seoDescription:
      'Profile of Afaq Fraz, Founder and Chief Executive Officer of Qiffie Technologies LLC — driving engineering rigor, SEO architecture, and digital product innovation.',
    eyebrow: 'Founder Profile',
    headline: 'Afaq Fraz',
    lead: 'Founder & Chief Executive Officer, Qiffie Technologies LLC. Focused on uniting software engineering discipline, technical search architecture, and accountable digital growth.',
    sections: [
      {
        heading: 'Philosophy & operating principles',
        body: [
          'Afaq Fraz founded Qiffie Technologies LLC with a straightforward conviction: digital quality should never feel flimsy, rushed, or disconnected from commercial reality. Whether architecting a custom multi-page web platform, resolving a complex Merchant Center suspension, or designing a technical SEO roadmap, the standard should reflect genuine care and durable craft.',
          'Rather than chasing short-term trends or exaggerated marketing claims, his focus centers on transparent client relationships, clean technical ownership, structured editorial quality, and building lasting software through the Qiffie platform.',
        ],
      },
      {
        heading: 'Direct areas of executive focus',
        body: [
          'Afaq works closely with leadership teams across the United States, United Kingdom, Canada, and Australia on digital transformation planning, architecture reviews, and strategic growth alignment.',
        ],
        points: [
          { title: 'Digital Architecture & Web Strategy', detail: 'Moving companies beyond cluttered one-page sites to structured, authoritative platforms.' },
          { title: 'Search & Acquisition Governance', detail: 'Connecting technical SEO, Google Ads, Meta Ads, and Merchant Center into unified systems.' },
          { title: 'Product Development — Qiffie SaaS', detail: 'Guiding product vision, usability standards, and iterative feature releases.' },
          { title: 'Client Partnership Standards', detail: 'Ensuring every engagement emphasizes clarity, documentation, and honest communication.' },
        ],
      },
    ],
    ctaHeading: 'Discuss a strategic initiative directly',
    ctaLabel: 'Contact Qiffie',
    ctaPath: '/contact',
  },
  '/about/our-process': {
    slug: 'our-process',
    path: '/about/our-process',
    title: 'Our Process',
    seoTitle: 'Our Process | How Qiffie Technologies LLC Delivers',
    seoDescription:
      'Explore the four-phase engineering and growth delivery process used by Qiffie Technologies LLC — from discovery and architecture to launch and optimization.',
    eyebrow: 'Delivery Methodology',
    headline: 'Predictable execution shaped by explicit review gates.',
    lead: 'Ambiguity slows momentum. Every Qiffie engagement follows a structured, transparent lifecycle so stakeholders know exactly what is being built, why each decision matters, and what comes next.',
    sections: [
      {
        heading: 'Four stages from discovery to durable scale',
        body: [
          'Our methodology adapts smoothly across website builds, software platforms, SEO migrations, and paid acquisition accounts — preserving rigor without unnecessary bureaucracy.',
        ],
        points: [
          { title: '01. Discovery & Existing-State Audit', detail: 'Inventory existing URLs, technical debt, tracking health, policy compliance, and commercial goals before proposing solutions.' },
          { title: '02. Architecture & Blueprint', detail: 'Finalize sitemaps, wireframes, design systems, schema plans, campaign hierarchies, and redirect matrices for explicit approval.' },
          { title: '03. Build, QA & Editorial Review', detail: 'Ship modular code, structured content, verified integrations, and staging previews tested across desktop and mobile.' },
          { title: '04. Launch, Verification & Optimization', detail: 'Confirm live indexing, redirects, tracking parity, and Core Web Vitals — then transition into measured ongoing growth.' },
        ],
      },
    ],
    ctaHeading: 'Ready to walk through your project scope?',
    ctaLabel: 'Request a Scoping Call',
    ctaPath: '/get-a-quote',
  },
  '/about/our-technology': {
    slug: 'our-technology',
    path: '/about/our-technology',
    title: 'Our Technology',
    seoTitle: 'Our Technology Stack & Standards | Qiffie Technologies LLC',
    seoDescription:
      'Modern engineering stack, performance targets, technical SEO infrastructure, and security practices powering Qiffie Technologies LLC deliveries.',
    eyebrow: 'Technology Standards',
    headline: 'Modern, maintainable tools selected for longevity — not hype.',
    lead: 'We standardize on mature, strongly typed ecosystems that deliver fast user experiences today and remain straightforward for your internal team to maintain tomorrow.',
    sections: [
      {
        heading: 'Core architecture layers',
        body: [
          'Every technical choice balances initial delivery speed, runtime performance, search engine clarity, security posture, and long-term total cost of ownership.',
        ],
        points: [
          { title: 'Frontend & Design Systems', detail: 'React, TypeScript, Tailwind design tokens, and semantic accessible HTML.' },
          { title: 'Backend, Data & Cloud', detail: 'Node.js, Express, Firebase Firestore, SQL architectures where relational queries fit best, and secure API proxies.' },
          { title: 'Technical SEO & Analytics', detail: 'Dynamic XML sitemap indexes, robots governance, JSON-LD graphs, GA4, Enhanced Conversions, and Conversions API.' },
          { title: 'Commerce & Media Infrastructure', detail: 'Shopify, clean block-based WordPress, Google Merchant Center Content API, and structured supplemental feeds.' },
        ],
      },
    ],
    ctaHeading: 'Need an architecture review for an existing stack?',
    ctaLabel: 'Contact Our Team',
    ctaPath: '/contact',
  },
};

export interface ProductSubPageData {
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  blocks: {
    heading: string;
    body: string;
    items?: { label: string; title: string; detail: string }[];
  }[];
}

export const PRODUCT_PAGES: Record<string, ProductSubPageData> = {
  '/products': {
    path: '/products',
    title: 'Products',
    seoTitle: 'Software Products | Qiffie Technologies LLC',
    seoDescription: 'Explore first-party SaaS products engineered by Qiffie Technologies LLC, led by the Qiffie platform.',
    eyebrow: 'Qiffie Software',
    headline: 'First-party software shaped by real operational practice.',
    lead: 'Alongside client engineering and acquisition services, Qiffie Technologies LLC builds focused SaaS software designed to bring clarity to modern digital operations.',
    blocks: [
      {
        heading: 'Featured Product: Qiffie Platform',
        body: 'Qiffie consolidates content governance, technical SEO checks, campaign context, and lead workflow visibility inside one calm workspace built for founders, operators, and digital teams.',
        items: [
          { label: '01', title: 'Features Overview', detail: 'Explore modular capabilities spanning page architecture, SEO hygiene, and operational reporting.' },
          { label: '02', title: 'How It Works', detail: 'See the step-by-step operating workflow from workspace connection to team publishing.' },
          { label: '03', title: 'Roadmap', detail: 'Transparent view into capabilities currently live, in active development, and planned next.' },
        ],
      },
    ],
  },
  '/products/qiffie': {
    path: '/products/qiffie',
    title: 'Qiffie Platform',
    seoTitle: 'Qiffie SaaS Platform | Unified Digital Operations Workspace',
    seoDescription:
      'Discover Qiffie — the SaaS workspace by Qiffie Technologies LLC designed to unify website management, technical SEO auditing, editorial workflows, and lead tracking.',
    eyebrow: 'Product · Qiffie SaaS',
    headline: 'One calm workspace for your website, search health, content, and inquiries.',
    lead: 'Built out of real day-to-day lessons managing international digital platforms, Qiffie removes the friction of juggling fragmented spreadsheets, opaque SEO checklists, and disconnected lead inboxes.',
    blocks: [
      {
        heading: 'Designed for operators who care about quality',
        body: 'Instead of drowning teams in noisy vanity gauges, Qiffie surfaces the structural health, content readiness, and commercial actions that actually matter.',
        items: [
          { label: 'CMS', title: 'Structured Page & Block Management', detail: 'Organize service, product, industry, and editorial pages with draft, preview, and publish workflows.' },
          { label: 'SEO', title: 'Live Heading & Metadata Checks', detail: 'Spot missing H1s, duplicate titles, missing alt attributes, and canonical gaps before publishing.' },
          { label: 'Editorial', title: '100-Article Strategy Tracker', detail: 'Manage keywords, search intent, outlines, internal links, and human review gates in one system.' },
          { label: 'CRM', title: 'Lead & Inquiry Pipeline', detail: 'Capture, filter, track status, and export inbound project and contact submissions cleanly.' },
        ],
      },
      {
        heading: 'Clear ownership and modular rollout',
        body: 'Teams can adopt Qiffie as the operational layer behind a Qiffie-built digital platform or request an early-access briefing to evaluate compatibility with existing workflows.',
      },
    ],
  },
  '/products/qiffie/features': {
    path: '/products/qiffie/features',
    title: 'Qiffie Features',
    seoTitle: 'Features | Qiffie SaaS Platform',
    seoDescription: 'Detailed feature overview of the Qiffie platform including block editing, technical SEO auditing, redirect management, and editorial workflows.',
    eyebrow: 'Qiffie · Features',
    headline: 'Purpose-built capabilities without bloated complexity.',
    lead: 'Every module inside Qiffie maps directly to a recurring operational job across engineering, content, search, and lead management.',
    blocks: [
      {
        heading: 'Core platform modules',
        body: 'Designed to keep marketing, editorial, and technical teams working cleanly from one source of truth.',
        items: [
          { label: '01', title: 'Reusable Block Page Builder', detail: 'Assemble hero, editorial text, split media, feature, FAQ, and CTA blocks safely without writing code.' },
          { label: '02', title: 'Technical SEO & Heading Auditor', detail: 'Inspect H1 counts, skipped heading levels, missing descriptions, alt text gaps, and canonical URLs.' },
          { label: '03', title: 'Segmented Sitemap Generation', detail: 'Generate clean XML sitemap indexes organized by pages, services, products, industries, locations, and blog.' },
          { label: '04', title: '301 Redirect Governance', detail: 'Maintain explicit redirect rules with automated chain and loop checks during URL migrations.' },
          { label: '05', title: 'Editorial Review Pipeline', detail: 'Track target keywords, secondary terms, search intent, outlines, and review status before publishing.' },
          { label: '06', title: 'Real-Time Lead Inbox', detail: 'Capture contact and quote submissions with status tracking, search filters, and CSV export.' },
        ],
      },
    ],
  },
  '/products/qiffie/how-it-works': {
    path: '/products/qiffie/how-it-works',
    title: 'How Qiffie Works',
    seoTitle: 'How It Works | Qiffie SaaS Platform',
    seoDescription: 'Understand how Qiffie connects structured content, SEO validation, redirect control, and lead management into a repeatable daily workflow.',
    eyebrow: 'Qiffie · How It Works',
    headline: 'A clear four-step operating flow from draft to verified launch.',
    lead: 'Qiffie introduces lightweight guardrails so teams move faster without breaking site structure, metadata, or lead tracking.',
    blocks: [
      {
        heading: 'From concept to published page',
        body: 'Every asset moves through predictable stages with full visibility across technical and editorial stakeholders.',
        items: [
          { label: 'Step 01', title: 'Plan & Structure', detail: 'Define route slug, search intent, target keyword, outline, and internal links inside the editorial manager.' },
          { label: 'Step 02', title: 'Compose With Blocks', detail: 'Draft clean long-form pages using structured hero, editorial, comparison, FAQ, and CTA blocks.' },
          { label: 'Step 03', title: 'Audit Automatically', detail: 'Run the heading hierarchy, metadata, canonical, and image alt checker before publishing.' },
          { label: 'Step 04', title: 'Publish & Monitor', detail: 'Push live to canonical URLs, update segmented XML sitemaps automatically, and manage inbound leads.' },
        ],
      },
    ],
  },
  '/products/qiffie/roadmap': {
    path: '/products/qiffie/roadmap',
    title: 'Qiffie Roadmap',
    seoTitle: 'Product Roadmap | Qiffie SaaS Platform',
    seoDescription: 'Explore current capabilities, active engineering priorities, and upcoming planned releases for the Qiffie SaaS platform.',
    eyebrow: 'Qiffie · Roadmap',
    headline: 'Transparent direction for our evolving product suite.',
    lead: 'We publish our roadmap candidly so prospective partners understand what is live today and where ongoing engineering investment is focused.',
    blocks: [
      {
        heading: 'Current & upcoming milestones',
        body: 'Timelines remain flexible around quality gates and real customer feedback.',
        items: [
          { label: 'Live Now', title: 'Block Page Builder & Core CMS', detail: 'Draft, preview, publish, and schedule custom pages alongside portfolio, blog, and company settings.' },
          { label: 'Live Now', title: 'SEO Auditor, Redirects & Sitemaps', detail: 'Heading checker, explicit 301 manager, segmented XML sitemaps, and 100-article editorial tracking.' },
          { label: 'In Progress', title: 'Enhanced Team Roles & Approvals', detail: 'Granular editorial, technical SEO, and executive review permissions.' },
          { label: 'Planned', title: 'Search Console & Feed Diagnostics', detail: 'Read-only integration concepts for surfacing index coverage and feed health alerts directly in workspace.' },
        ],
      },
    ],
  },
  '/products/qiffie/faq': {
    path: '/products/qiffie/faq',
    title: 'Qiffie Product FAQ',
    seoTitle: 'Product FAQ | Qiffie SaaS Platform',
    seoDescription: 'Answers to common questions about Qiffie deployment, ownership, SEO workflows, security, and access.',
    eyebrow: 'Qiffie · FAQ',
    headline: 'Practical answers before you evaluate the platform.',
    lead: 'Clear details covering ownership, integration, security posture, and how Qiffie fits alongside your current team.',
    blocks: [
      {
        heading: 'Frequently asked questions',
        body: 'Reach inquiry@qiffie.com if you have technical or procurement questions not covered here.',
        items: [
          { label: 'Access', title: 'How do teams get access to Qiffie?', detail: 'Request a briefing via our quote or contact page. We walk through your workflow and confirm deployment fit before onboarding.' },
          { label: 'Ownership', title: 'Who owns our pages, articles, and lead data?', detail: 'Your organization retains full ownership of all content, media, SEO metadata, redirects, and inquiry records.' },
          { label: 'SEO Safety', title: 'Does Qiffie support human review before publishing?', detail: 'Yes. Draft and review statuses ensure nothing goes live until editorial and technical checks are approved.' },
          { label: 'Security', title: 'Can private admin routes stay hidden from search engines?', detail: 'Yes. Admin paths are excluded from XML sitemaps and disallowed explicitly in robots.txt.' },
        ],
      },
    ],
  },
  '/products/qiffie/updates': {
    path: '/products/qiffie/updates',
    title: 'Qiffie Updates',
    seoTitle: 'Product Updates & Changelog | Qiffie SaaS Platform',
    seoDescription: 'Latest platform improvements, architectural releases, and milestone updates from the Qiffie engineering team.',
    eyebrow: 'Qiffie · Updates',
    headline: 'Recent releases and platform milestones.',
    lead: 'Focused, meaningful improvements documented plainly as they ship.',
    blocks: [
      {
        heading: 'Release notes',
        body: 'Verified platform milestones deployed to Qiffie Technologies LLC infrastructure.',
        items: [
          { label: 'December 2026', title: 'Enterprise Architecture & Multi-Page Upgrade', detail: 'Launched dedicated service hubs across web, SEO, Google Ads, Meta Ads, and Merchant Center alongside mega-menu navigation.' },
          { label: 'December 2026', title: 'Segmented Sitemap Index & Heading Checker', detail: 'Added separate XML sitemaps by resource type, explicit 301 redirect rules, and live semantic heading diagnostics.' },
          { label: 'December 2026', title: '100-Article Editorial Strategy Workspace', detail: 'Integrated keyword, intent, outline, internal link, and review-status tracking directly in the Admin dashboard.' },
        ],
      },
    ],
  },
};
