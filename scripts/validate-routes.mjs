import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonicalUrl, routeRegistry, sitemapUrls } from '../src/lib/route-registry.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const problems = [];
const pages = new Set();

function collectPages(directory, segments = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isFile() && /^page\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      const route = '/' + segments.join('/');
      if (pages.has(route)) problems.push(`Multiple page files resolve to ${route}.`);
      pages.add(route);
    }

    if (!entry.isDirectory() || /^[_@]/.test(entry.name) || /^\(\.{1,3}\)/.test(entry.name)) continue;
    const routeGroup = /^\(.+\)$/.test(entry.name);
    collectPages(resolve(directory, entry.name), routeGroup ? segments : [...segments, entry.name]);
  }
}

collectPages(resolve(root, 'src/app'));

for (const page of pages) {
  if (!Object.hasOwn(routeRegistry, page)) problems.push(`${page} needs an indexing decision in route-registry.ts.`);
}

for (const [path, entry] of Object.entries(routeRegistry)) {
  if (!pages.has(path)) problems.push(`${path} is registered but has no page file.`);
  if (!['index', 'noindex', 'private', 'utility', 'redirect'].includes(entry.indexing)) {
    problems.push(`${path} has an invalid indexing decision.`);
  }
  if (entry.indexing === 'index' && /[\[\]?#%]/.test(path)) {
    problems.push(`${path} is not a concrete sitemap path. Dynamic pages need a reviewed concrete URL strategy.`);
  }
  if (['index', 'noindex'].includes(entry.indexing) && (!entry.title?.trim() || !entry.description?.trim())) {
    problems.push(`${path} needs a page title and description.`);
  }
}

if (process.argv.includes('--built')) {
  const expected = sitemapUrls();
  const xml = readFileSync(resolve(root, '.next/server/app/sitemap.xml.body'), 'utf8');
  const generated = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (JSON.stringify(expected.toSorted()) !== JSON.stringify(generated.toSorted())) {
    problems.push('The built sitemap disagrees with the indexable route registry.');
  }

  const { redirects } = JSON.parse(readFileSync(resolve(root, '.next/routes-manifest.json'), 'utf8'));
  for (const url of expected) {
    const path = new URL(url).pathname;
    const redirectsAway = redirects.some((route) => !route.internal &&
      !route.has?.length && !route.missing?.length && new RegExp(route.regex).test(path));
    if (redirectsAway) problems.push(`${path} redirects and cannot be in the sitemap.`);
  }

  for (const [path, entry] of Object.entries(routeRegistry)) {
    const file = resolve(root, '.next/server/app', `${path.slice(1) || 'index'}.html`);
    if (!existsSync(file)) continue;
    const head = readFileSync(file, 'utf8').split('</head>', 1)[0];
    const noindex = [...head.matchAll(/<meta name="robots" content="([^"]+)"/g)]
      .some((match) => match[1].split(',').map((value) => value.trim()).includes('noindex'));

    if (entry.indexing === 'index') {
      const canonicals = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]);
      if (noindex || canonicals.length !== 1 || canonicals[0] !== canonicalUrl(path)) {
        problems.push(`${path} must have one matching canonical and allow indexing.`);
      }
    } else if (entry.indexing !== 'redirect' && !noindex) {
      problems.push(`${path} must publish a noindex directive.`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked indexing decisions for ${pages.size} pages and ${sitemapUrls().length} sitemap URLs.`);
}
