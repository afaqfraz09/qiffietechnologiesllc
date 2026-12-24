export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'Won' | 'Lost' | 'in_scoping' | 'closed' | 'new' | 'contacted';

export interface LeadSubmission {
  id?: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  country?: string;
  website?: string;
  service?: string;
  serviceInterest?: string;
  projectType?: string;
  budget?: string;
  estimatedBudget?: string;
  timeline?: string;
  description?: string;
  message?: string;
  sourcePage?: string;
  referralSource?: string;
  status: any;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export type LeadInquiry = LeadSubmission;

export interface NewsletterSubscription {
  id: string;
  email: string;
  subscribedAt: string;
  source?: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  projectType: string;
  tagline: string;
  description: string;
  challenge: string;
  architecture: string;
  solution: string;
  results: {
    metric: string;
    label: string;
  }[];
  technologies: string[];
  coverImage: string;
  galleryImages?: string[];
  liveUrl?: string;
  isFeatured: boolean;
  publishedDate: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
}

export type JobListing = JobOpening;

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  tags: string[];
  readTime: string;
  publishedDate: string;
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  heroTagline: string;
  iconName: string;
  gradient: string;
  problem: {
    headline: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    headline: string;
    description: string;
    highlights: string[];
  };
  capabilities: {
    title: string;
    description: string;
    technologies: string[];
  }[];
  features: string[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  techStack: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  useCases: {
    title: string;
    industry: string;
    description: string;
    impact: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
  projectSlug?: string;
  metricsResult?: string;
  isFeatured?: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Contract' | 'Remote';
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  isPublished: boolean;
}

export interface JobApplication {
  id?: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  portfolioUrl?: string;
  resumeUrl?: string;
  coverLetter?: string;
  createdAt: string;
  status: 'New' | 'Reviewing' | 'Interviewing' | 'Accepted' | 'Rejected';
}

export interface SocialLink {
  id: string;
  platform: 'linkedin' | 'twitter' | 'github' | 'instagram' | 'facebook' | 'youtube' | 'custom';
  name: string;
  url: string;
  icon?: string;
  isEnabled: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  isExternal?: boolean;
  order: number;
  children?: { label: string; path: string; description?: string }[];
}

export interface CompanySettings {
  companyName: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  businessHours: string;
  socialLinks: SocialLink[];
  stats: {
    projectsDelivered: number;
    clientSatisfactionRate: number;
    uptimeSla: string;
    aiAutomationsActive: number;
  };
  maintenanceMode: boolean;
  announcementBar?: {
    enabled: boolean;
    text: string;
    link?: string;
  };
}

export interface SEOSettings {
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  defaultOgImage: string;
  siteUrl: string;
  twitterHandle: string;
  robotsTxt: string;
  indexingEnabled: boolean;
  customHeadCode?: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  resourceType: 'lead' | 'portfolio' | 'blog' | 'settings' | 'service' | 'page' | 'auth' | 'redirect' | 'editorial';
  resourceId?: string;
  details?: string;
}

export type BlockType = 'hero' | 'editorial' | 'features' | 'split' | 'faq' | 'cta' | 'text' | 'stats' | 'testimonials';

export interface PageSection {
  id: string;
  type: BlockType;
  title?: string;
  subtitle?: string;
  content?: string;
  buttonText?: string;
  buttonLink?: string;
  imageUrl?: string;
  items?: { heading: string; body: string }[];
  isVisible: boolean;
}

export interface PageDocument {
  id: string;
  slug: string;
  title: string;
  description: string;
  sections: PageSection[];
  isPublished: boolean;
  status?: 'draft' | 'published' | 'scheduled';
  scheduledDate?: string;
  includeInSitemap?: boolean;
  noIndex?: boolean;
  lastUpdated: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
}

export interface RedirectRule {
  id: string;
  from: string;
  to: string;
  code: 301 | 302;
  note?: string;
  createdAt: string;
}

export type EditorialStatus = 'planned' | 'draft' | 'review' | 'published';

export interface EditorialArticleItem {
  id: string;
  number: number;
  title: string;
  slug: string;
  category: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  searchIntent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
  servicePath: string;
  targetMarket: 'Global' | 'USA' | 'UK' | 'Canada' | 'Australia';
  outline: string[];
  internalLinks: string[];
  author: string;
  status: EditorialStatus;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt: string;
}

export type ServiceCategoryId = 'web' | 'seo' | 'google-ads' | 'meta-ads' | 'merchant-center' | 'engineering';

export interface EnterpriseServicePageData {
  slug: string;
  legacySlug?: string;
  category: ServiceCategoryId;
  categoryLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSummary: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroSecondaryPath: string;
  lastmod: string;
  introduction: {
    heading: string;
    paragraphs: string[];
    keyTakeaways: string[];
  };
  whyItMatters: {
    heading: string;
    description: string;
    points: { title: string; detail: string }[];
  };
  offeringsTypes: {
    heading: string;
    intro: string;
    items: { title: string; description: string; idealFor: string }[];
  };
  capabilities: {
    heading: string;
    intro: string;
    groups: { title: string; summary: string; deliverables: string[] }[];
  };
  processSteps: {
    heading: string;
    intro: string;
    steps: { index: string; title: string; duration: string; description: string }[];
  };
  methodology: {
    heading: string;
    subheading: string;
    pillars: { title: string; description: string }[];
  };
  responsiveOrChannelStrategy: {
    heading: string;
    description: string;
    comparisons: { dimension: string; standardApproach: string; qiffieApproach: string }[];
  };
  performanceAndTechnical: {
    heading: string;
    description: string;
    specs: { area: string; standard: string; detail: string }[];
  };
  securityAndMaintenance: {
    heading: string;
    description: string;
    controls: string[];
  };
  industryApplications: {
    heading: string;
    sectors: { name: string; path: string; application: string }[];
  };
  deliveryExpectations: {
    heading: string;
    milestones: { phase: string; outputs: string }[];
  };
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}
