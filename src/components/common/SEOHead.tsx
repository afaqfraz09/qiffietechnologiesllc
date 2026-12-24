import React, { useEffect } from 'react';
import { COMPANY_META } from '../../data/siteArchitecture';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    category: string;
    url: string;
  };
  faqSchema?: { question: string; answer: string }[];
  personSchema?: {
    name: string;
    jobTitle: string;
    description: string;
    url: string;
  };
  softwareSchema?: {
    name: string;
    description: string;
    applicationCategory: string;
    url: string;
  };
  schemaMarkup?: Record<string, any> | Record<string, any>[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonical,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
  author,
  breadcrumbs,
  serviceSchema,
  faqSchema,
  personSchema,
  softwareSchema,
  schemaMarkup,
}) => {
  const siteUrl = COMPANY_META.website;
  const resolvedPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const rawCanonical = canonicalUrl || canonical || `${siteUrl}${resolvedPath === '/' ? '' : resolvedPath}`;
  const fullCanonical = rawCanonical.startsWith('http')
    ? rawCanonical
    : `${siteUrl}${rawCanonical.startsWith('/') ? '' : '/'}${rawCanonical}`;

  const resolvedTitle = title.includes('Qiffie') ? title : `${title} | ${COMPANY_META.legalName}`;
  const resolvedImage = ogImage || `${siteUrl}/logo-icon.svg`;

  useEffect(() => {
    document.title = resolvedTitle;

    const setMeta = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    };

    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    });

    // Open Graph
    setMeta('meta[property="og:type"]', { property: 'og:type', content: ogType });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: COMPANY_META.legalName });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: resolvedTitle });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: fullCanonical });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: resolvedImage });

    // Twitter
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: resolvedTitle });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: resolvedImage });

    // Canonical
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = fullCanonical;

    // Multi-entity JSON-LD Graph
    const graph: Record<string, any>[] = [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: COMPANY_META.legalName,
        url: siteUrl,
        email: COMPANY_META.email,
        founder: {
          '@type': 'Person',
          name: COMPANY_META.founder,
        },
        logo: `${siteUrl}/logo-icon.svg`,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: COMPANY_META.legalName,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': ogType === 'article' ? 'Article' : 'WebPage',
        '@id': `${fullCanonical}#webpage`,
        url: fullCanonical,
        name: resolvedTitle,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        ...(ogType === 'article'
          ? {
              headline: resolvedTitle,
              datePublished: publishedTime || modifiedTime,
              dateModified: modifiedTime || publishedTime,
              author: {
                '@type': 'Person',
                name: author || COMPANY_META.founder,
              },
              publisher: { '@id': `${siteUrl}/#organization` },
            }
          : {}),
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.path.startsWith('http') ? b.path : `${siteUrl}${b.path}`,
        })),
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.category,
        url: serviceSchema.url.startsWith('http') ? serviceSchema.url : `${siteUrl}${serviceSchema.url}`,
        provider: { '@id': `${siteUrl}/#organization` },
      });
    }

    if (faqSchema && faqSchema.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqSchema.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    if (personSchema) {
      graph.push({
        '@type': 'Person',
        name: personSchema.name,
        jobTitle: personSchema.jobTitle,
        description: personSchema.description,
        url: personSchema.url.startsWith('http') ? personSchema.url : `${siteUrl}${personSchema.url}`,
        worksFor: { '@id': `${siteUrl}/#organization` },
      });
    }

    if (softwareSchema) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: softwareSchema.name,
        description: softwareSchema.description,
        applicationCategory: softwareSchema.applicationCategory,
        operatingSystem: 'Web',
        url: softwareSchema.url.startsWith('http') ? softwareSchema.url : `${siteUrl}${softwareSchema.url}`,
        provider: { '@id': `${siteUrl}/#organization` },
      });
    }

    if (schemaMarkup) {
      if (Array.isArray(schemaMarkup)) {
        graph.push(...schemaMarkup);
      } else {
        graph.push(schemaMarkup);
      }
    }

    const scriptId = 'qiffie-json-ld-graph';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [
    resolvedTitle,
    description,
    fullCanonical,
    resolvedImage,
    ogType,
    noIndex,
    publishedTime,
    modifiedTime,
    author,
    breadcrumbs,
    serviceSchema,
    faqSchema,
    personSchema,
    softwareSchema,
    schemaMarkup,
    siteUrl,
  ]);

  return null;
};
