import type { MetadataRoute } from 'next';
import { siteOrigin } from '@/lib/route-registry';

export default function robots(): MetadataRoute.Robots {
  // Cloudflare adds the site's managed crawler preferences to the origin file.
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteOrigin).href,
  };
}
