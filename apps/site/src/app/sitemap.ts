import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { departmentHref, departments } from '@/features/catalog';
import { productSlugs } from '@/features/products/find-product';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/products',
    ...departments.map(departmentHref),
    ...productSlugs.map((slug) => `/product/${slug}`),
    '/wholesale',
    '/about',
    '/contact',
    '/privacy',
  ].map((path) => ({ url: site.url + path }));
}
