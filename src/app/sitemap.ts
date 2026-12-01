import type { MetadataRoute } from 'next';
import { sitemapUrls } from '@/lib/route-registry';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapUrls().map((url) => ({ url }));
}
