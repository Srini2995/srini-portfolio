import type { MetadataRoute } from 'next';
import { publicPages, siteUrl } from '@/lib/site';
import { products } from '@/lib/store/products';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicPages.map(({ path, priority }) => ({
      url: path === '/' ? siteUrl : `${siteUrl}${path}`,
      priority,
    })),
    ...products.map((product) => ({ url: `${siteUrl}/store/${product.slug}`, priority: 0.4 })),
  ];
}
