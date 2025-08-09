# Mission Metal Buildings Website (Next.js + Cloudflare Pages)

Marketing & lead generation site for Mission Metal Buildings, modeled after missionmb.com. Built with Next.js 15 (App Router), Tailwind CSS (v4), and deployed using OpenNext on Cloudflare Pages/Workers.

## Implemented Features
* Core static pages: Home, Products, Gallery, FAQ, About, Privacy Policy, Terms of Service, Accessibility
* Category landing pages: Commercial Buildings, Metal Garages, Agricultural Barns, Carports
* Homepage sections: Hero, Why Choose, Process, Solutions (categories), Comparison Table, Testimonials, FAQ Preview, Final CTA
* TypeScript content models + seed data (features, process steps, FAQs, testimonials, categories)
* Structured Data (JSON-LD): Organization (global), FAQ (full FAQ page), Project Gallery (ItemList), Articles (per post)
* Sitemap (`/sitemap.xml`) & robots (`/robots.txt`)
* SEO defaults: dynamic title template, Open Graph, Twitter card
* Responsive, mobile nav, accessible accordions (details/summary)

## Roadmap / Next Steps
* Replace Gallery placeholder SVGs with real project images (optimize via `next/image` remote domains)
* Article content (replace placeholders) + MDX migration
* Replace placeholder copy with finalized marketing content
* Add social profiles to Organization JSON-LD
* Add canonical tag & analytics (e.g., Plausible/GA) if required
* Performance pass (Lighthouse ≥ 90 all categories) & alt text for images

## Getting Started
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Build & Preview
```bash
npm run build
npm start
```

## Deploy (Cloudflare Pages)
Set build command: `npm run build`
Output: (handled by OpenNext adapter). Ensure project connected to repo; pushes to `main` deploy automatically.

## Content Editing
Edit structured content in `src/content/*.ts`.
Add or modify homepage sections under `src/sections/home` then import into `app/page.tsx`.

## Adding Blog (Future)
1. Create `src/content/articles.ts` or MDX files under `content/blog/*.mdx`.
2. Add route: `app/blog/[slug]/page.tsx` using dynamic params.
3. Extend sitemap generation with posts.

## SEO Notes
* Title template: `%s | Mission Metal Buildings`
* Add per-page `description` metadata as pages gain real content
* Extend `organizationJsonLd` with logo & social URLs
* Add BreadcrumbList structured data
* Inject Article / Breadcrumb JSON-LD for blog once added

## Image Domains
Configured in `next.config.ts` (`missionmb.com`, `design.missionmb.com`). Add CDN domains if image hosting changes.

## Accessibility Checklist (Ongoing)
* Provide alt text for all non-decorative images
* Maintain heading hierarchy (H1 per page, H2 sections)
* Ensure color contrast (primary palette designed for WCAG AA)

## Tech Stack
* Next.js 15 App Router
* React 19
* Tailwind CSS v4 inline theme tokens
* TypeScript
* OpenNext Cloudflare adapter

## Scripts
| Script | Purpose |
| ------ | ------- |
| dev | Local development server |
| build | Production build |
| start | Start built app locally |
| deploy | OpenNext build + deploy via Cloudflare (Workers) |
| preview | Preview OpenNext bundle locally |

## License
Proprietary – internal project scaffold for Mission Metal Buildings.
