import type { Metadata } from 'next';
import { canonicalUrl, routeEntry, siteName, type SitePath, type SocialImage } from './route-registry';

const defaultSocialImage: SocialImage = {
  url: '/images/og-image.webp',
  width: 1200,
  height: 630,
  alt: siteName,
};

export function pageMetadata(path: SitePath): Metadata {
  const entry = routeEntry(path);

  if (entry.indexing !== 'index' && entry.indexing !== 'noindex') {
    return { robots: { index: false, follow: false } };
  }

  const { title, description, image = defaultSocialImage } = entry;
  const url = canonicalUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName, type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    ...(entry.indexing === 'noindex' && { robots: { index: false } }),
  };
}
