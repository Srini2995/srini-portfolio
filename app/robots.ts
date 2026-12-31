import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

/**
 * Cart, checkout and order pages are not blocked here. They carry a noindex tag,
 * and a crawler can only obey that tag if it is allowed to read the page.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
