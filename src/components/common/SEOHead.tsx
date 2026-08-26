import React, { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  type?: 'website' | 'article' | 'service';
  structuredData?: Record<string, any>;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = 'Qiffie Technologies | Enterprise Software, AI Engineering & Digital Solutions',
  description = 'Qiffie Technologies designs and engineers high-performance web applications, cloud infrastructure, AI systems, and digital experiences.',
  canonical = 'https://qiffie.com',
  ogImage = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
  type = 'website',
  structuredData,
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update standard meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute('content', ogImage);

    // Schema JSON-LD injection
    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': type === 'article' ? 'Article' : type === 'service' ? 'Service' : 'Organization',
      name: 'Qiffie Technologies',
      url: canonical,
      logo: 'https://qiffie.com/logo.svg',
      description: description,
      sameAs: [
        'https://linkedin.com/company/qiffie-technologies',
        'https://x.com/qiffietech',
        'https://github.com/qiffie-technologies'
      ],
      ...structuredData,
    };

    let scriptTag = document.getElementById('json-ld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(defaultSchema);
  }, [title, description, canonical, ogImage, type, structuredData]);

  return null;
};
