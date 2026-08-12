import React, { useEffect } from 'react';
import { Product } from '../../types';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  product?: Product;
  breadcrumbs?: Array<{ name: string; path: string }>;
  customJsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_OG_IMAGE = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80';
const SITE_NAME = 'ELITEHIVE STORE';

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath = '',
  keywords,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  product,
  breadcrumbs,
  customJsonLd,
}) => {
  useEffect(() => {
    // 1. Page Title
    const formattedTitle = title.includes(SITE_NAME) 
      ? title 
      : `${title} — ${SITE_NAME}`;
    document.title = formattedTitle;

    // Helper to set or create meta tag
    const setMetaTag = (selector: string, attributeName: string, attributeValue: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set or create link tag
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullCanonicalUrl = canonicalPath ? `${origin}${canonicalPath}` : typeof window !== 'undefined' ? window.location.href : '';

    // 2. Core Meta Tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    setMetaTag('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');

    // 3. Canonical Link
    if (fullCanonicalUrl) {
      setLinkTag('canonical', fullCanonicalUrl);
    }

    // 4. OpenGraph Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', formattedTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage || DEFAULT_OG_IMAGE);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', fullCanonicalUrl);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);

    // 5. Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', formattedTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage || DEFAULT_OG_IMAGE);

    // 6. JSON-LD Structured Data
    const jsonLdScripts: Record<string, unknown>[] = [];

    // Organization & Website Schema
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': SITE_NAME,
      'url': origin || 'https://elitehivestore.com',
      'potentialAction': {
        '@type': 'SearchAction',
        'target': `${origin}/shop?search={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    });

    // Product Schema (Strictly using real ratings/reviews, NO fake ratings/reviews)
    if (product) {
      const productSchema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': product.name,
        'image': product.images,
        'description': product.description || product.shortDescription,
        'sku': product.sku,
        'mpn': product.sku,
        'brand': {
          '@type': 'Brand',
          'name': product.brand || 'ELITEHIVE'
        },
        'offers': {
          '@type': 'Offer',
          'url': fullCanonicalUrl,
          'priceCurrency': product.currency || 'USD',
          'price': product.price.toFixed(2),
          'priceValidUntil': new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0],
          'itemCondition': 'https://schema.org/NewCondition',
          'availability': product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          'seller': {
            '@type': 'Organization',
            'name': SITE_NAME
          }
        }
      };

      // Only attach aggregateRating if real reviewCount > 0
      if (product.reviewCount && product.reviewCount > 0 && product.rating) {
        productSchema['aggregateRating'] = {
          '@type': 'AggregateRating',
          'ratingValue': product.rating,
          'reviewCount': product.reviewCount,
          'bestRating': '5',
          'worstRating': '1'
        };
      }

      jsonLdScripts.push(productSchema);
    }

    // Breadcrumb Schema
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbListSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          'position': idx + 1,
          'name': crumb.name,
          'item': crumb.path.startsWith('http') ? crumb.path : `${origin}${crumb.path}`
        }))
      };
      jsonLdScripts.push(breadcrumbListSchema);
    }

    // Custom JSON-LD
    if (customJsonLd) {
      if (Array.isArray(customJsonLd)) {
        jsonLdScripts.push(...customJsonLd);
      } else {
        jsonLdScripts.push(customJsonLd);
      }
    }

    // Inject JSON-LD to DOM
    let scriptTag = document.querySelector('script[id="elitehive-seo-jsonld"]') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'elitehive-seo-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLdScripts);

  }, [title, description, canonicalPath, keywords, ogType, ogImage, noIndex, product, breadcrumbs, customJsonLd]);

  return null;
};
