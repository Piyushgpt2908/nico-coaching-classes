import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  path?: string;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function usePageMetadata({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
  breadcrumbs,
  structuredData,
}: PageMetadataOptions): void {
  useEffect(() => {
    document.title = title;
    const baseUrl = siteConfig.seo.siteUrl.replace(/\/$/, '');
    const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${baseUrl}${cleanPath}`;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robots);

    const gscToken = (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim();
    if (gscToken) {
      upsertMetaTag('name', 'google-site-verification', gscToken);
    }

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', siteConfig.brandName);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:locale', 'en_IN');

    upsertMetaTag('name', 'twitter:card', 'summary');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const scriptId = 'page-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const graphItems: Array<Record<string, unknown>> = [];
    if (structuredData) {
      if (Array.isArray(structuredData)) {
        graphItems.push(...structuredData);
      } else {
        graphItems.push(structuredData);
      }
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graphItems.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          ...(crumb.path
            ? { item: `${baseUrl}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}` }
            : { item: canonicalUrl }),
        })),
      });
    }

    if (graphItems.length > 0) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(graphItems.length === 1 ? graphItems[0] : graphItems);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById(scriptId);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, canonicalPath, robots, breadcrumbs, structuredData]);
}
