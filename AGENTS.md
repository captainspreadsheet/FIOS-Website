<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Public routes and search indexing

- When adding, removing or renaming an App Router page, update `src/lib/route-registry.ts` in the same change. Decide explicitly whether it is `index`, `noindex`, `private`, `utility` or `redirect`. Add a page title and description for public pages. Use `pageMetadata` in the relevant server page or layout and add any page-specific social image to its registry entry.
- Only `index` entries are emitted by `src/app/sitemap.ts`. Choose `noindex` for intentionally unlisted public URLs. Private pages still require access controls. API handlers, file conventions, config-only redirects, parallel slots and intercepted variants are outside the standalone page inventory. Dynamic route templates stay out of the sitemap until a reviewed concrete URL strategy is implemented.
- Run `npm run validate:routes` and `npm run build`. The build checks the generated sitemap and rejects URLs that match unconditional Next.js redirects. Check externally configured redirects and the effective production robots file after deployment. Keep Cloudflare's managed crawler preferences enabled.
