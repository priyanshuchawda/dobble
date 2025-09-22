// src/components/seo-head.tsx

import React, { useEffect } from 'react';
import { SEOMetaData, generateMetaTags, generateStructuredData, getCanonicalUrl } from '../lib/seo-utils';

interface SeoHeadProps {
  data: SEOMetaData;
  structuredData?: {
    type: string;
    data: any;
  };
}

const SeoHead: React.FC<SeoHeadProps> = ({ data, structuredData }) => {
  useEffect(() => {
    const head = document.head;
    const existingMetaTags: HTMLElement[] = [];
    const existingStructuredDataScripts: HTMLElement[] = [];

    // Set title
    document.title = data.title;

    // Generate and set meta tags
    const metaTags = generateMetaTags(data);
    for (const [name, content] of Object.entries(metaTags)) {
      let metaElement = head.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!metaElement) {
        metaElement = head.querySelector(`meta[property="${name}"]`) as HTMLMetaElement;
      }
      if (!metaElement) {
        metaElement = document.createElement('meta');
        if (name.startsWith('og:') || name.startsWith('twitter:')) {
          metaElement.setAttribute('property', name);
        } else {
          metaElement.setAttribute('name', name);
        }
        head.appendChild(metaElement);
      }
      metaElement.setAttribute('content', content);
      existingMetaTags.push(metaElement);
    }

    // Set canonical URL
    let canonicalLink = head.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', getCanonicalUrl(data.url));
    existingMetaTags.push(canonicalLink);

    // Generate and set structured data
    if (structuredData) {
      const sd = generateStructuredData(structuredData.type, structuredData.data);
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(sd);
      head.appendChild(script);
      existingStructuredDataScripts.push(script);
    }

    // Cleanup on unmount (optional, but good practice for SPAs)
    return () => {
      // For a single-page application, meta tags are usually managed globally
      // and not removed per component. However, if this component is used
      // for dynamic content that changes the head, this cleanup is useful.
      // For this project, we'll assume the main index.html handles most static SEO
      // and this component adds/overrides for specific pages/dynamic content.
      // We'll keep the title change and structured data cleanup.
      if (structuredData) {
        existingStructuredDataScripts.forEach(script => script.remove());
      }
      // We don't remove meta tags set by generateMetaTags here, as they might be
      // intended to persist or be overridden by subsequent SeoHead components.
      // The primary meta tags are handled by index.html.
    };
  }, [data, structuredData]);

  return null; // This component doesn't render anything visible
};

export default SeoHead;
