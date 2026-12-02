export type SocialImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

type PageEntry =
  | { indexing: 'index' | 'noindex'; title: string; description: string; image?: SocialImage }
  | { indexing: 'private' | 'utility' | 'redirect' };

export const siteOrigin = 'https://fiahoustonhamilton.com';
export const siteName = 'Figure It Out with Fia';

export const routeRegistry = {
  '/': {
    indexing: 'index',
    title: siteName,
    description: 'Creative direction, AI production and resources for founders and creatives who want to think and make on their own terms.',
  },
  '/about': {
    indexing: 'index',
    title: 'About Fia Houston-Hamilton | Figure It Out with Fia',
    description: 'Meet Fia Houston-Hamilton, a Cornwall-based creative director working with founders and creatives worldwide.',
  },
  '/selectedwork': {
    indexing: 'index',
    title: 'Selected Work | Figure It Out with Fia',
    description: 'Explore Fia Houston-Hamilton’s work in creative direction, campaign concepts, cinematic UGC and AI production.',
  },
  '/resources': {
    indexing: 'index',
    title: 'Creative AI Resources | Figure It Out with Fia',
    description: 'Explore guides, tools and frameworks for creative thinking, cinematic AI and building your own visual workflows.',
  },
  '/fluent': {
    indexing: 'index',
    title: 'Fluent Waitlist | Figure It Out with Fia',
    description: 'Fluent is a tool-agnostic AI course about how to think and create with AI. Join the waitlist to hear when the next cohort opens.',
  },
  '/contact': {
    indexing: 'index',
    title: 'Contact | Figure It Out with Fia',
    description: 'Get in touch with Fia Houston-Hamilton about creative direction, production or building creative AI systems together.',
  },
  '/services': {
    indexing: 'index',
    title: 'Creative Direction and Strategy Services | Figure It Out with Fia',
    description: 'Explore creative direction, brand audits, done-for-you production and Creative OS strategy sessions with Fia Houston-Hamilton.',
  },
  '/creative-os': {
    indexing: 'index',
    title: 'Creative OS | AI Strategy Session with Fia Houston-Hamilton',
    description: 'Book a £150, 60-minute AI strategy and implementation session with Fia Houston-Hamilton. Work through a creative or business challenge and get a written action plan.',
    image: {
      url: '/images/creative-os-social.jpg',
      width: 1200,
      height: 675,
      alt: 'Creative OS. Dream bigger. We’ll figure out the how. 60 minutes, £150.',
    },
  },
  '/read': {
    indexing: 'index',
    title: 'The Archive | Figure It Out with Fia',
    description: 'Read Fia Houston-Hamilton’s essays on creative thinking, AI, identity and making work with a point of view.',
  },
} as const satisfies Record<string, PageEntry>;

export type SitePath = keyof typeof routeRegistry;

export function isSitePath(path: string): path is SitePath {
  return Object.hasOwn(routeRegistry, path);
}

export function routeEntry(path: SitePath): PageEntry {
  return routeRegistry[path];
}

export function canonicalUrl(path: SitePath) {
  return path === '/' ? siteOrigin : new URL(path, siteOrigin).href;
}

export function sitemapUrls() {
  return (Object.keys(routeRegistry) as SitePath[])
    .filter((path) => routeEntry(path).indexing === 'index')
    .map(canonicalUrl);
}
