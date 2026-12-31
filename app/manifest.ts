import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';
import { siteName } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: profile.shortName,
    description: profile.summary,
    start_url: '/',
    display: 'minimal-ui',
    background_color: '#ffa6c9',
    theme_color: '#ffa6c9',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
