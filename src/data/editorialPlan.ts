import { EditorialArticleItem, EditorialStatus } from '../types';

interface ArticleSeed {
  title: string;
  keyword: string;
  secondary: string[];
  intent: EditorialArticleItem['searchIntent'];
  servicePath: string;
  market: EditorialArticleItem['targetMarket'];
  category: string;
  status?: EditorialStatus;
}

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const SEEDS: ArticleSeed[] = [
  // Web Engineering (18)
  { title: 'How to Scope an Enterprise Website Development Project', keyword: 'enterprise website development scope', secondary: ['website architecture plan', 'web build checklist'], intent: 'Commercial', servicePath: '/services/website-development', market: 'Global', category: 'Web Engineering', status: 'draft' },
  { title: 'Custom Website Development vs Pre-Built Templates for Growing Teams', keyword: 'custom website vs template', secondary: ['bespoke web engineering', 'long-term maintainability'], intent: 'Commercial', servicePath: '/services/custom-website-development', market: 'USA', category: 'Web Engineering', status: 'draft' },
  { title: 'Choosing Between Multi-Page Architecture and Single-Page Sites for SEO', keyword: 'multi-page vs single-page seo', secondary: ['dedicated service urls', 'crawlability'], intent: 'Informational', servicePath: '/services/website-development', market: 'Global', category: 'Web Engineering' },
  { title: 'E-commerce Checkout UX Patterns That Reduce Abandonment', keyword: 'ecommerce checkout ux', secondary: ['mobile checkout clarity', 'cart optimization'], intent: 'Commercial', servicePath: '/services/ecommerce-development', market: 'USA', category: 'Web Engineering' },
  { title: 'Designing Scalable Web Applications With TypeScript and React', keyword: 'web application architecture react typescript', secondary: ['modular frontend', 'component system'], intent: 'Informational', servicePath: '/services/web-application-development', market: 'Global', category: 'Web Engineering' },
  { title: 'Multi-Tenant SaaS Development Fundamentals for Founders', keyword: 'saas development architecture', secondary: ['role based access', 'cloud data modeling'], intent: 'Commercial', servicePath: '/services/saas-development', market: 'USA', category: 'Web Engineering' },
  { title: 'When to Choose WordPress vs Custom React Architecture', keyword: 'wordpress vs custom react website', secondary: ['cms flexibility', 'web performance'], intent: 'Commercial', servicePath: '/services/wordpress-development', market: 'UK', category: 'Web Engineering' },
  { title: 'How to Execute a Website Redesign Without Losing Organic Rankings', keyword: 'website redesign seo migration', secondary: ['301 redirect map', 'url preservation'], intent: 'Commercial', servicePath: '/services/website-redesign', market: 'Global', category: 'Web Engineering', status: 'review' },
  { title: 'Monthly Website Maintenance Checklist for Business-Critical Sites', keyword: 'website maintenance checklist', secondary: ['uptime hygiene', 'dependency updates'], intent: 'Informational', servicePath: '/services/website-maintenance', market: 'Global', category: 'Web Engineering' },
  { title: 'Improving Largest Contentful Paint on Image-Heavy Service Pages', keyword: 'improve lcp image optimization', secondary: ['core web vitals', 'asset bundling'], intent: 'Informational', servicePath: '/services/website-speed-optimization', market: 'Global', category: 'Web Engineering' },
  { title: 'Reducing Cumulative Layout Shift Across Dynamic Web Layouts', keyword: 'fix cumulative layout shift cls', secondary: ['aspect ratio stability', 'font loading'], intent: 'Informational', servicePath: '/services/website-speed-optimization', market: 'Global', category: 'Web Engineering' },
  { title: 'Interaction to Next Paint: Practical JavaScript Optimization Steps', keyword: 'optimize interaction to next paint inp', secondary: ['main thread blocking', 'bundle size'], intent: 'Informational', servicePath: '/services/website-speed-optimization', market: 'USA', category: 'Web Engineering' },
  { title: 'Structuring Enterprise Design Systems Without UI Bloat', keyword: 'enterprise design system tokens', secondary: ['tailwind design tokens', 'typography scale'], intent: 'Informational', servicePath: '/services/custom-website-development', market: 'Global', category: 'Web Engineering' },
  { title: 'Web Accessibility Basics Every B2B Website Should Ship', keyword: 'b2b website accessibility checklist', secondary: ['keyboard navigation', 'semantic html'], intent: 'Informational', servicePath: '/services/website-development', market: 'UK', category: 'Web Engineering' },
  { title: 'Building Reliable Lead Capture Forms Connected to a Live CRM', keyword: 'website lead capture crm integration', secondary: ['form validation', 'lead attribution'], intent: 'Commercial', servicePath: '/services/web-application-development', market: 'USA', category: 'Web Engineering' },
  { title: 'Planning API Integrations for Custom Business Web Portals', keyword: 'web portal api integration planning', secondary: ['server proxy pattern', 'error handling'], intent: 'Informational', servicePath: '/services/web-application-development', market: 'Canada', category: 'Web Engineering' },
  { title: 'Mobile-First Responsive Grid Design for Complex Service Pages', keyword: 'responsive enterprise web layout', secondary: ['fluid typography', 'mobile usability'], intent: 'Informational', servicePath: '/services/website-development', market: 'Australia', category: 'Web Engineering' },
  { title: 'Website Security Hygiene: Least Privilege and Safe Rendering', keyword: 'website security checklist business', secondary: ['input validation', 'safe html rendering'], intent: 'Informational', servicePath: '/services/website-maintenance', market: 'Global', category: 'Web Engineering' },

  // Technical & Strategic SEO (20)
  { title: 'Technical SEO Audit Framework for Enterprise Websites', keyword: 'technical seo audit framework', secondary: ['crawl diagnostics', 'indexing checks'], intent: 'Commercial', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO', status: 'draft' },
  { title: 'Designing Segmented XML Sitemaps for Large Service Sites', keyword: 'segmented xml sitemap index', secondary: ['lastmod accuracy', 'crawler efficiency'], intent: 'Informational', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO', status: 'draft' },
  { title: 'Robots.txt Configuration Mistakes That Block Important Assets', keyword: 'robots.txt best practices seo', secondary: ['admin disallow', 'render resources'], intent: 'Informational', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO' },
  { title: 'How to Fix Multiple H1 Tags and Broken Heading Hierarchies', keyword: 'heading hierarchy h1 h2 h3 seo', secondary: ['semantic outline', 'accessibility headings'], intent: 'Informational', servicePath: '/services/on-page-seo', market: 'Global', category: 'SEO' },
  { title: 'Canonical URL Governance for Filtered E-commerce Categories', keyword: 'canonical url ecommerce filters', secondary: ['duplicate urls', 'faceted navigation'], intent: 'Informational', servicePath: '/services/ecommerce-seo', market: 'USA', category: 'SEO' },
  { title: 'Preventing Redirect Chains and Loops During Site Migrations', keyword: 'avoid 301 redirect chains loops', secondary: ['migration qa', 'equity preservation'], intent: 'Informational', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO' },
  { title: 'Local SEO Architecture for Multi-Location Service Businesses', keyword: 'multi location local seo structure', secondary: ['city landing pages', 'local schema'], intent: 'Commercial', servicePath: '/services/local-seo', market: 'USA', category: 'SEO' },
  { title: 'On-Page SEO Blueprint for Long-Form B2B Service Pages', keyword: 'on page seo service page blueprint', secondary: ['search intent alignment', 'internal linking'], intent: 'Informational', servicePath: '/services/on-page-seo', market: 'UK', category: 'SEO' },
  { title: 'E-commerce Product Page SEO Without Keyword Stuffing', keyword: 'ecommerce product page seo', secondary: ['product schema', 'buyer clarity'], intent: 'Commercial', servicePath: '/services/ecommerce-seo', market: 'USA', category: 'SEO' },
  { title: 'International SEO: Planning USA, UK, Canada, and Australia Pages', keyword: 'international seo multi country strategy', secondary: ['regional content', 'canonical alignment'], intent: 'Commercial', servicePath: '/services/international-seo', market: 'Global', category: 'SEO' },
  { title: 'Ethical Off-Page SEO and Authority Building Without Spam Links', keyword: 'ethical off page seo strategy', secondary: ['digital pr', 'brand mentions'], intent: 'Informational', servicePath: '/services/off-page-seo', market: 'Global', category: 'SEO' },
  { title: 'Complete SEO Audit Deliverables: What Decision-Makers Should Expect', keyword: 'seo audit deliverables checklist', secondary: ['prioritized roadmap', 'technical fixes'], intent: 'Commercial', servicePath: '/services/seo-audit', market: 'Global', category: 'SEO' },
  { title: 'Implementing JSON-LD Schema for Organizations, Services, and FAQs', keyword: 'json ld schema markup services', secondary: ['breadcrumb list', 'article schema'], intent: 'Informational', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO' },
  { title: 'Internal Linking Models Connecting Blogs, Guides, and Service Pages', keyword: 'internal linking architecture seo', secondary: ['topic clusters', 'anchor text hygiene'], intent: 'Informational', servicePath: '/services/on-page-seo', market: 'Global', category: 'SEO' },
  { title: 'How to Handle Discontinued Products and Expired Pages in SEO', keyword: 'expired product page seo handling', secondary: ['404 vs 301', 'category fallback'], intent: 'Informational', servicePath: '/services/ecommerce-seo', market: 'Australia', category: 'SEO' },
  { title: 'Evaluating Search Intent Before Drafting New Landing Pages', keyword: 'search intent mapping landing pages', secondary: ['commercial keywords', 'content depth'], intent: 'Informational', servicePath: '/services/seo', market: 'Global', category: 'SEO' },
  { title: 'Diagnosing Crawl Waste and Soft 404 Errors in Enterprise Sites', keyword: 'fix soft 404 crawl waste', secondary: ['server status codes', 'index bloat'], intent: 'Informational', servicePath: '/services/technical-seo', market: 'Global', category: 'SEO' },
  { title: 'Why Unique Titles and Meta Descriptions Still Matter for CTR', keyword: 'unique meta titles descriptions seo', secondary: ['snippet clarity', 'duplicate metadata'], intent: 'Informational', servicePath: '/services/on-page-seo', market: 'Global', category: 'SEO' },
  { title: 'Structuring an SEO Editorial Calendar Around Commercial Priorities', keyword: 'seo editorial calendar b2b', secondary: ['topic authority', 'review workflow'], intent: 'Commercial', servicePath: '/services/seo', market: 'Canada', category: 'SEO' },
  { title: 'Image Alt Attributes and Media Naming for Accessibility and Search', keyword: 'image alt text seo guidelines', secondary: ['descriptive captions', 'visual search'], intent: 'Informational', servicePath: '/services/on-page-seo', market: 'Global', category: 'SEO' },

  // Google Ads (16)
  { title: 'Structuring High-Intent Google Search Ads Campaigns by Service Line', keyword: 'google search ads campaign structure', secondary: ['ad group intent', 'negative keywords'], intent: 'Commercial', servicePath: '/services/google-search-ads', market: 'USA', category: 'Google Ads', status: 'draft' },
  { title: 'Landing Page Alignment Rules That Improve Google Ads Quality Score', keyword: 'google ads landing page alignment', secondary: ['message match', 'page speed'], intent: 'Informational', servicePath: '/services/google-ads', market: 'Global', category: 'Google Ads' },
  { title: 'When Google Display Ads Work—and When to Avoid Broad Placements', keyword: 'google display ads strategy b2b', secondary: ['placement exclusions', 'remarketing'], intent: 'Commercial', servicePath: '/services/google-display-ads', market: 'Global', category: 'Google Ads' },
  { title: 'Building Effective YouTube Ads Hooks for Product Education', keyword: 'youtube ads video structure', secondary: ['creative pacing', 'audience intent'], intent: 'Informational', servicePath: '/services/youtube-ads', market: 'USA', category: 'Google Ads' },
  { title: 'Performance Max Setup Guide: Asset Groups and Signal Discipline', keyword: 'performance max setup best practices', secondary: ['feed segmentation', 'brand exclusions'], intent: 'Commercial', servicePath: '/services/performance-max', market: 'Global', category: 'Google Ads' },
  { title: 'Protecting Branded Search Budgets Inside Google Ads Accounts', keyword: 'branded search vs non branded google ads', secondary: ['budget control', 'pmax overlap'], intent: 'Informational', servicePath: '/services/google-ads', market: 'UK', category: 'Google Ads' },
  { title: 'Negative Keyword Maintenance Routines for B2B Lead Generation', keyword: 'negative keyword list b2b google ads', secondary: ['search term audit', 'wasted spend'], intent: 'Informational', servicePath: '/services/google-search-ads', market: 'USA', category: 'Google Ads' },
  { title: 'Clean Conversion Tracking Hygiene Before Enabling Smart Bidding', keyword: 'google ads conversion tracking hygiene', secondary: ['lead quality', 'primary conversions'], intent: 'Informational', servicePath: '/services/google-ads', market: 'Global', category: 'Google Ads' },
  { title: 'Comparing Exact, Phrase, and Broad Match in Modern Google Ads', keyword: 'google ads match types guide', secondary: ['query governance', 'intent filtering'], intent: 'Informational', servicePath: '/services/google-search-ads', market: 'Canada', category: 'Google Ads' },
  { title: 'Google Ads Policy Compliance Checklist for Regulated Industries', keyword: 'google ads policy compliance review', secondary: ['landing page disclosures', 'editorial rules'], intent: 'Informational', servicePath: '/services/google-ads', market: 'Global', category: 'Google Ads' },
  { title: 'Pairing YouTube Remarketing With High-Intent Search Capture', keyword: 'youtube remarketing search funnel', secondary: ['assisted discovery', 'frequency caps'], intent: 'Commercial', servicePath: '/services/youtube-ads', market: 'Australia', category: 'Google Ads' },
  { title: 'Auditing Google Display Placement Quality to Cut Invalid Clicks', keyword: 'google display placement audit', secondary: ['app exclusions', 'brand safety'], intent: 'Informational', servicePath: '/services/google-display-ads', market: 'Global', category: 'Google Ads' },
  { title: 'How Performance Max Uses Product Feeds vs Custom Text Assets', keyword: 'pmax feed only vs asset groups', secondary: ['shopping allocation', 'creative testing'], intent: 'Informational', servicePath: '/services/performance-max', market: 'USA', category: 'Google Ads' },
  { title: 'Structuring Regional Google Ads Accounts Across USA, UK, and Australia', keyword: 'international google ads account structure', secondary: ['time zone bidding', 'currency hygiene'], intent: 'Commercial', servicePath: '/services/google-ads', market: 'Global', category: 'Google Ads' },
  { title: 'Writing Clear Responsive Search Ad Headlines Without Clickbait', keyword: 'responsive search ads copywriting', secondary: ['pinning strategy', 'ad relevance'], intent: 'Informational', servicePath: '/services/google-search-ads', market: 'UK', category: 'Google Ads' },
  { title: 'Diagnosing Falling Lead Quality in Automated Google Ads Campaigns', keyword: 'google ads poor lead quality fix', secondary: ['crm feedback', 'form friction'], intent: 'Commercial', servicePath: '/services/google-ads', market: 'Global', category: 'Google Ads' },

  // Meta Ads (14)
  { title: 'Meta Ads Account Architecture for Predictable Creative Testing', keyword: 'meta ads account structure testing', secondary: ['campaign simplification', 'creative angles'], intent: 'Commercial', servicePath: '/services/meta-ads', market: 'USA', category: 'Meta Ads', status: 'draft' },
  { title: 'Facebook Ads Lead Generation: Instant Forms vs Dedicated Landing Pages', keyword: 'facebook instant forms vs landing page', secondary: ['lead intent', 'qualification'], intent: 'Commercial', servicePath: '/services/facebook-ads', market: 'Global', category: 'Meta Ads' },
  { title: 'Designing Instagram Ads Creative Built for Vertical Mobile Feeds', keyword: 'instagram ads reels stories creative', secondary: ['safe zones', 'clear hierarchy'], intent: 'Informational', servicePath: '/services/instagram-ads', market: 'USA', category: 'Meta Ads' },
  { title: 'Structuring Retargeting Sequences on Facebook Without Ad Fatigue', keyword: 'facebook ads retargeting frequency', secondary: ['audience windows', 'creative rotation'], intent: 'Informational', servicePath: '/services/facebook-ads', market: 'UK', category: 'Meta Ads' },
  { title: 'Why Website Speed Directly Impacts Paid Social Conversion Efficiency', keyword: 'mobile page speed meta ads', secondary: ['bounce rate', 'checkout clarity'], intent: 'Informational', servicePath: '/services/website-speed-optimization', market: 'Global', category: 'Meta Ads' },
  { title: 'Catalog Ads Setup for E-commerce Brands Using Meta Commerce Manager', keyword: 'meta dynamic catalog ads setup', secondary: ['product feed sync', 'collection creative'], intent: 'Commercial', servicePath: '/services/meta-ads', market: 'USA', category: 'Meta Ads' },
  { title: 'Writing Clear, Policy-Safe Meta Ad Copy for Service Businesses', keyword: 'meta ads policy compliant copy', secondary: ['clear claims', 'direct cta'], intent: 'Informational', servicePath: '/services/facebook-ads', market: 'Global', category: 'Meta Ads' },
  { title: 'Coordinating Instagram Brand Awareness With Google Search Capture', keyword: 'instagram ads google search coordination', secondary: ['demand creation', 'attribution clarity'], intent: 'Commercial', servicePath: '/services/instagram-ads', market: 'Canada', category: 'Meta Ads' },
  { title: 'Event Tracking Checklist for Reliable Meta Pixel Configuration', keyword: 'meta pixel event tracking checklist', secondary: ['deduplication', 'conversion events'], intent: 'Informational', servicePath: '/services/meta-ads', market: 'Global', category: 'Meta Ads' },
  { title: 'Static vs Short-Form Video Formats in Paid Social Testing', keyword: 'static vs video meta ads', secondary: ['production workflow', 'message clarity'], intent: 'Informational', servicePath: '/services/instagram-ads', market: 'Australia', category: 'Meta Ads' },
  { title: 'Building Offer Pages Dedicated to Facebook Campaign Traffic', keyword: 'facebook ads landing page design', secondary: ['message continuity', 'mobile form'], intent: 'Commercial', servicePath: '/services/facebook-ads', market: 'Global', category: 'Meta Ads' },
  { title: 'Avoiding Audience Overlap Inside Mature Meta Ads Accounts', keyword: 'meta ads audience overlap fix', secondary: ['consolidation', 'auction efficiency'], intent: 'Informational', servicePath: '/services/meta-ads', market: 'USA', category: 'Meta Ads' },
  { title: 'Evaluating B2B Lead Quality Beyond Cost Per Lead on Meta', keyword: 'meta ads b2b lead quality metrics', secondary: ['crm pipeline', 'qualified rate'], intent: 'Commercial', servicePath: '/services/facebook-ads', market: 'UK', category: 'Meta Ads' },
  { title: 'Maintaining Consistent Visual Branding Across Paid Social Campaigns', keyword: 'paid social creative brand consistency', secondary: ['design system', 'landing match'], intent: 'Informational', servicePath: '/services/instagram-ads', market: 'Global', category: 'Meta Ads' },

  // Google Merchant Center (14)
  { title: 'Complete Google Merchant Center Setup Checklist for New Stores', keyword: 'google merchant center setup checklist', secondary: ['domain verification', 'shipping policies'], intent: 'Commercial', servicePath: '/services/merchant-center-setup', market: 'USA', category: 'Merchant Center', status: 'draft' },
  { title: 'Understanding Misrepresentation Suspensions in Google Merchant Center', keyword: 'merchant center misrepresentation fix', secondary: ['storefront trust', 'policy alignment'], intent: 'Commercial', servicePath: '/services/merchant-center-suspension', market: 'Global', category: 'Merchant Center', status: 'draft' },
  { title: 'Optimizing Product Titles and Attributes in Google Shopping Feeds', keyword: 'google shopping product title optimization', secondary: ['gtin brand', 'attribute structure'], intent: 'Informational', servicePath: '/services/product-feed-optimization', market: 'USA', category: 'Merchant Center' },
  { title: 'Fixing Price and Availability Mismatches Between Feed and Storefront', keyword: 'merchant center price mismatch fix', secondary: ['product json ld', 'crawl timing'], intent: 'Informational', servicePath: '/services/product-feed-optimization', market: 'Global', category: 'Merchant Center' },
  { title: 'Structuring Google Shopping Ads Campaigns by Product Margin Tiers', keyword: 'google shopping ads custom labels', secondary: ['campaign priority', 'catalog segmentation'], intent: 'Commercial', servicePath: '/services/google-shopping-ads', market: 'UK', category: 'Merchant Center' },
  { title: 'Preparing Return, Refund, and Shipping Pages for Merchant Center Review', keyword: 'merchant center return shipping policy', secondary: ['checkout transparency', 'contact clarity'], intent: 'Informational', servicePath: '/services/merchant-center-suspension', market: 'USA', category: 'Merchant Center' },
  { title: 'Common Image Disapprovals in Google Merchant Center and How to Fix Them', keyword: 'merchant center image disapproval fix', secondary: ['promotional overlays', 'aspect ratio'], intent: 'Informational', servicePath: '/services/google-merchant-center', market: 'Global', category: 'Merchant Center' },
  { title: 'Using Supplemental Feeds to Enrich Merchant Center Product Data', keyword: 'supplemental feed merchant center', secondary: ['category mapping', 'custom labels'], intent: 'Informational', servicePath: '/services/product-feed-optimization', market: 'Canada', category: 'Merchant Center' },
  { title: 'When to Request a Review After a Google Merchant Center Suspension', keyword: 'merchant center appeal review timing', secondary: ['cooldown avoidance', 'full audit'], intent: 'Commercial', servicePath: '/services/merchant-center-suspension', market: 'Global', category: 'Merchant Center' },
  { title: 'Managing Multi-Country Currency Feeds in Google Merchant Center', keyword: 'multi country google merchant center feed', secondary: ['regional policies', 'shipping zones'], intent: 'Commercial', servicePath: '/services/google-merchant-center', market: 'Australia', category: 'Merchant Center' },
  { title: 'Comparing Standard Shopping vs Performance Max for E-commerce Catalogs', keyword: 'standard shopping vs performance max', secondary: ['search term control', 'feed visibility'], intent: 'Commercial', servicePath: '/services/google-shopping-ads', market: 'USA', category: 'Merchant Center' },
  { title: 'GTIN, MPN, and Brand Identifier Hygiene for Shopping Eligibility', keyword: 'gtin mpn merchant center requirements', secondary: ['product identifiers', 'approval rates'], intent: 'Informational', servicePath: '/services/product-feed-optimization', market: 'Global', category: 'Merchant Center' },
  { title: 'Auditing Contact Information Consistency Before Merchant Center Verification', keyword: 'merchant center contact verification', secondary: ['business identity', 'footer consistency'], intent: 'Informational', servicePath: '/services/merchant-center-setup', market: 'UK', category: 'Merchant Center' },
  { title: 'Ongoing Monthly Feed Health Monitoring for Active Retail Catalogs', keyword: 'merchant center feed health monitoring', secondary: ['warning resolution', 'sku sync'], intent: 'Informational', servicePath: '/services/google-merchant-center', market: 'Global', category: 'Merchant Center' },

  // SaaS & Product (8)
  { title: 'Inside Qiffie: Designing a Unified Digital Operations Platform', keyword: 'qiffie saas platform overview', secondary: ['workflow governance', 'cms architecture'], intent: 'Navigational', servicePath: '/products/qiffie', market: 'Global', category: 'Qiffie Product', status: 'draft' },
  { title: 'Connecting Content Publishing, SEO Audits, and Lead Capture in One Admin', keyword: 'unified cms seo leads platform', secondary: ['editorial workflow', 'heading checker'], intent: 'Commercial', servicePath: '/products/qiffie/features', market: 'Global', category: 'Qiffie Product' },
  { title: 'How Structured Block-Based Page Builders Prevent Layout Drift', keyword: 'block based cms page builder', secondary: ['design guardrails', 'draft preview'], intent: 'Informational', servicePath: '/products/qiffie/how-it-works', market: 'Global', category: 'Qiffie Product' },
  { title: 'Planning a Transparent SaaS Product Roadmap Around Customer Needs', keyword: 'transparent saas product roadmap', secondary: ['release discipline', 'feature scoping'], intent: 'Informational', servicePath: '/products/qiffie/roadmap', market: 'Global', category: 'Qiffie Product' },
  { title: 'Why Editorial Review Workflows Beat Auto-Published AI Blog Content', keyword: 'editorial review workflow seo content', secondary: ['quality governance', 'human editing'], intent: 'Informational', servicePath: '/resources', market: 'Global', category: 'Qiffie Product' },
  { title: 'Designing Calm, Readable B2B Admin Interfaces in Light Mode', keyword: 'light theme enterprise admin dashboard', secondary: ['visual hierarchy', 'low fatigue'], intent: 'Informational', servicePath: '/services/saas-development', market: 'Global', category: 'Qiffie Product' },
  { title: 'Role-Based CMS Governance for Multi-Department Marketing Teams', keyword: 'role based cms workflow', secondary: ['draft approval', 'audit clarity'], intent: 'Commercial', servicePath: '/services/web-application-development', market: 'USA', category: 'Qiffie Product' },
  { title: 'Building Documented Release Updates for Enterprise Software Products', keyword: 'saas changelog updates best practices', secondary: ['customer clarity', 'version communication'], intent: 'Informational', servicePath: '/products/qiffie/updates', market: 'Global', category: 'Qiffie Product' },

  // Industries & Markets (10)
  { title: 'Website Architecture Guide for Multi-Location Healthcare Clinics', keyword: 'healthcare website local seo structure', secondary: ['accessible forms', 'clinic pages'], intent: 'Commercial', servicePath: '/industries/healthcare', market: 'USA', category: 'Industries' },
  { title: 'SEO and Lead Capture Strategy for Real Estate Brokerages', keyword: 'real estate website seo lead capture', secondary: ['property taxonomy', 'sold listings'], intent: 'Commercial', servicePath: '/industries/real-estate', market: 'USA', category: 'Industries' },
  { title: 'Digital Credibility Priorities for B2B Logistics & Freight Firms', keyword: 'logistics company website redesign', secondary: ['rfq workflows', 'lane pages'], intent: 'Commercial', servicePath: '/industries/logistics', market: 'Global', category: 'Industries' },
  { title: 'Designing Enrollment Pathways for EdTech and Training Academies', keyword: 'education website enrollment ux', secondary: ['course discovery', 'program pages'], intent: 'Commercial', servicePath: '/industries/education', market: 'UK', category: 'Industries' },
  { title: 'Unifying Online Catalogs and Physical Stores for Retail Brands', keyword: 'multi channel retail digital architecture', secondary: ['local seo', 'shopping feeds'], intent: 'Commercial', servicePath: '/industries/retail', market: 'Australia', category: 'Industries' },
  { title: 'Launch-Ready Web Engineering Checklist for Early-Stage Startups', keyword: 'startup website launch checklist', secondary: ['clean architecture', 'seo readiness'], intent: 'Commercial', servicePath: '/industries/startups', market: 'USA', category: 'Industries' },
  { title: 'How Professional Services Firms Build Authority Through Web Design', keyword: 'professional services website design', secondary: ['editorial trust', 'case clarity'], intent: 'Commercial', servicePath: '/industries/professional-services', market: 'UK', category: 'Industries' },
  { title: 'E-commerce Growth Priorities Across Technical SEO and Paid Shopping', keyword: 'ecommerce technical seo paid shopping', secondary: ['feed health', 'category depth'], intent: 'Commercial', servicePath: '/industries/ecommerce', market: 'Global', category: 'Industries' },
  { title: 'Cross-Border Digital Strategy for Canadian Brands Expanding South', keyword: 'canada us cross border ecommerce seo', secondary: ['regional urls', 'currency clarity'], intent: 'Commercial', servicePath: '/locations/canada', market: 'Canada', category: 'Industries' },
  { title: 'Preparing Digital Properties for UK Privacy and Cookie Expectations', keyword: 'uk website privacy cookie architecture', secondary: ['legal routes', 'policy clarity'], intent: 'Informational', servicePath: '/locations/uk', market: 'UK', category: 'Industries' },
];

export const INITIAL_EDITORIAL_PLAN: EditorialArticleItem[] = SEEDS.map((seed, index) => {
  const num = index + 1;
  return {
    id: `ed-${String(num).padStart(3, '0')}`,
    number: num,
    title: seed.title,
    slug: slugify(seed.title),
    category: seed.category,
    targetKeyword: seed.keyword,
    secondaryKeywords: seed.secondary,
    searchIntent: seed.intent,
    servicePath: seed.servicePath,
    targetMarket: seed.market,
    outline: [
      `Executive summary addressing "${seed.keyword}"`,
      `Core structural considerations and common pitfalls`,
      `Recommended Qiffie Technologies LLC implementation workflow`,
      `Validation checklist and links to ${seed.servicePath}`,
    ],
    internalLinks: [seed.servicePath, '/services', '/get-a-quote'],
    author: 'Afaq Fraz',
    status: seed.status ?? 'planned',
    seoTitle: `${seed.title} | Qiffie Technologies LLC`,
    seoDescription: `Structured editorial guide on ${seed.keyword}, implementation considerations, and next steps from Qiffie Technologies LLC.`,
    updatedAt: '2026-12-24',
  };
});

export const EDITORIAL_CATEGORIES: string[] = Array.from(
  new Set(INITIAL_EDITORIAL_PLAN.map((item) => item.category))
);
