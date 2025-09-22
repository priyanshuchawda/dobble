// src/lib/seo-utils.ts

export interface SEOMetaData {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

/**
 * Generate dynamic meta tags for SEO
 */
export const generateMetaTags = (data: SEOMetaData): Record<string, string> => {
  const baseUrl = 'https://dobble.xyz';
  const defaultImage = `${baseUrl}/og-image.jpg`;
  
  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords || 'software development, web development, mobile apps, cloud solutions',
    'og:title': data.title,
    'og:description': data.description,
    'og:image': data.image || defaultImage,
    'og:url': data.url || baseUrl,
    'og:type': data.type || 'website',
    'twitter:title': data.title,
    'twitter:description': data.description,
    'twitter:image': data.image || defaultImage,
    'twitter:card': 'summary_large_image',
  };
};

/**
 * Generate structured data for different page types
 */
export const generateStructuredData = (type: string, data: any) => {
  const baseStructure = {
    ' @context': 'https://schema.org',
  };

  switch (type) {
    case 'service':
      return {
        ...baseStructure,
        ' @type': 'Service',
        name: data.name,
        description: data.description,
        provider: {
          ' @type': 'Organization',
          name: 'Dobble',
          url: 'https://dobble.xyz',
        },
        areaServed: 'Worldwide',
        serviceType: data.serviceType,
      };

    case 'blogPost':
      return {
        ...baseStructure,
        ' @type': 'BlogPosting',
        headline: data.title,
        description: data.description,
        author: {
          ' @type': 'Organization',
          name: 'Dobble',
        },
        datePublished: data.publishedDate,
        dateModified: data.modifiedDate || data.publishedDate,
        mainEntityOfPage: {
          ' @type': 'WebPage',
          ' @id': data.url,
        },
        image: data.image,
        publisher: {
          ' @type': 'Organization',
          name: 'Dobble',
          logo: {
            ' @type': 'ImageObject',
            url: 'https://dobble.xyz/logo.png',
          },
        },
      };

    case 'product':
      return {
        ...baseStructure,
        ' @type': 'Product',
        name: data.name,
        description: data.description,
        brand: {
          ' @type': 'Brand',
          name: 'Dobble',
        },
        offers: {
          ' @type': 'Offer',
          price: data.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
      };

    default:
      return baseStructure;
  }
};

/**
 * Clean and optimize text for meta descriptions
 */
export const optimizeMetaDescription = (text: string, maxLength: number = 155): string => {
  // Remove HTML tags
  const cleanText = text.replace(/<[^>]*>/g, '');
  
  // Remove extra spaces
  const trimmedText = cleanText.replace(/\s+/g, ' ').trim();
  
  // Truncate to max length
  if (trimmedText.length <= maxLength) {
    return trimmedText;
  }
  
  // Find last complete sentence or word within limit
  const truncated = trimmedText.substr(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return truncated.substr(0, lastSpace) + '...';
};

/**
 * Generate breadcrumb structured data
 */
export const generateBreadcrumb = (items: { name: string; url: string }[]) => {
  return {
    ' @context': 'https://schema.org',
    ' @type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      ' @type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

/**
 * Format canonical URL
 */
export const getCanonicalUrl = (path: string = ''): string => {
  const baseUrl = 'https://dobble.xyz';
  const cleanPath = path.replace(/^\//, '').replace(/\/$/, '');
  return cleanPath ? `${baseUrl}/${cleanPath}` : baseUrl;
};

/**
 * Generate hreflang tags for international SEO
 */
export const generateHreflangTags = (currentPath: string) => {
  const languages = [
    { code: 'en', region: 'US', url: 'https://dobble.xyz' },
    { code: 'en', region: 'GB', url: 'https://uk.dobble.xyz' },
    { code: 'en', region: 'AU', url: 'https://au.dobble.xyz' },
  ];

  return languages.map(lang => ({
    rel: 'alternate',
    hreflang: `${lang.code}-${lang.region}`,
    href: `${lang.url}${currentPath}`,
  }));
};

/**
 * Track Core Web Vitals for SEO
 */
export const trackWebVitals = () => {
  if (typeof window !== 'undefined' && 'performance' in window) {
    // Largest Contentful Paint (LCP)
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // First Input Delay (FID)
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'first-input') {
          const delay = entry.processingStart - entry.startTime;
          console.log('FID:', delay);
        }
      });
    }).observe({ entryTypes: ['first-input'] });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (!entry.hadRecentInput && entry.entryType === 'layout-shift') {
          clsValue += entry.value;
          console.log('Current CLS:', clsValue);
        }
      });
    }).observe({ entryTypes: ['layout-shift'] });
  }
};

/**
 * Generate robots meta tag based on environment
 */
export const getRobotsMetaTag = (isDevelopment: boolean = false): string => {
  if (isDevelopment) {
    return 'noindex, nofollow';
  }
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
};

/**
 * Extract keywords from content
 */
export const extractKeywords = (content: string, limit: number = 10): string[] => {
  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'a', 'an', 'as', 'are', 'was',
    'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did',
    'will', 'would', 'should', 'could', 'may', 'might', 'must', 'shall',
    'can', 'need', 'to', 'of', 'in', 'for', 'with', 'from', 'about',
  ]);

  const words = content
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 3 && !stopWords.has(word));

  const wordFreq = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
};