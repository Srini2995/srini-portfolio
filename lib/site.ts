import type { Metadata } from 'next';
import { profile } from '@/content/profile';

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return 'http://localhost:3000';
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, '');
export const siteName = `${profile.name}, ${profile.role}`;

/** Pages that search engines should list, in order of importance. */
export const publicPages = [
  { path: '/', priority: 1 },
  { path: '/resume', priority: 0.9 },
  { path: '/store', priority: 0.8 },
  { path: '/store/race', priority: 0.7 },
  { path: '/payments', priority: 0.7 },
  { path: '/health', priority: 0.7 },
] as const;

interface PageMeta {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  /** The picture shown when the page is shared. Each one is an opengraph-image file in app/. */
  image?:
    | '/opengraph-image'
    | '/store/opengraph-image'
    | '/payments/opengraph-image'
    | '/health/opengraph-image';
}

/** One place that builds title, description, canonical and share tags for a page. */
export function pageMetadata({
  title,
  description,
  path,
  index = true,
  image = '/opengraph-image',
}: PageMeta): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      locale: 'en_IN',
      type: 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
