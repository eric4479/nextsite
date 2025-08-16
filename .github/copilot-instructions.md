## Mission Metal Buildings — Copilot instructions

This file gives succinct, actionable guidance for AI coding agents working on this repository so they can be productive immediately.

1. Big-picture architecture
   - Next.js 15 App Router (routes under `src/app/*`). Pages are composed from small section components in `src/sections/*` and layout components in `src/components/*`.
   - Static content is stored as TypeScript arrays under `src/content/*.ts` (e.g., `projects.ts`, `articles.ts`, `faqs.ts`). Update those files to change site content rather than editing pages directly.
   - Deployed with OpenNext adapter on Cloudflare (see `open-next.config.ts`, `wrangler.jsonc`). The worker entrypoint is `.open-next/worker.js` which is produced by the build.

2. Primary workflows (commands)
   - Install & dev: `npm install` then `npm run dev` (starts Next dev server on :3000).
   - Build: `npm run build` (Next + OpenNext build). Use `npm start` to run the built app locally.
   - Deploy: `npm run deploy` uses OpenNext Cloudflare helpers (`opennextjs-cloudflare build && opennextjs-cloudflare deploy`). Do NOT attempt to call `wrangler` directly unless updating Wrangler config.
   - Preview OpenNext bundle locally: `npm run preview`.

3. Project-specific conventions & patterns
   - Sections pattern: The homepage (`src/app/page.tsx`) imports and composes many `src/sections/home/*` components. New homepage sections should follow the same pattern (small, focused components, default export named component).
   - Content-as-code: Content lives in `src/content/*.ts` typed by `src/types/content.ts`. Content objects include `id`, `slug`, `title`, `image`, `width`, `height`, and `alt`. Preserve these fields to avoid breaking Image usage (`next/image` and remote patterns).
   - Structured Data: `src/lib/structuredData.ts` builds organization, FAQ, project, and article JSON-LD. Changes to SEO markup should be made here.
   - Styling: Tailwind v4 with a global CSS at `src/app/globals.css`. Keep utility classes and prefer Section components to accept minimal props and internal classNames.

4. Integration & external dependencies
   - OpenNext / Cloudflare: `@opennextjs/cloudflare` is used. See `open-next.config.ts` for caching overrides and `wrangler.jsonc` for worker settings and assets binding. Deploys expect Cloudflare project integration.
   - Remote image hosts: `next.config.ts` contains `images.remotePatterns` for `missionmb.com` and `design.missionmb.com`. If adding other CDNs, update this file.

5. Files to inspect when making changes
   - `src/app/layout.tsx` — global metadata, fonts, Site Header/Footer composition, and Organization JSON-LD injection.
   - `src/app/page.tsx` & `src/sections/home/*` — homepage composition pattern.
   - `src/content/*.ts` — canonical source for copy & media references.
   - `src/lib/structuredData.ts` — JSON-LD generation.
   - `next.config.ts`, `open-next.config.ts`, `wrangler.jsonc` — local dev helpers, image domains, OpenNext/Cloudflare configs.

6. Common tasks and concrete examples
   - Add a new project to the Gallery: edit `src/content/projects.ts`, add an object following existing examples (include width/height/alt). Then confirm images load (domains are allowed in `next.config.ts`).
   - Add a homepage section: create `src/sections/home/NewSection.tsx`, implement a small React component, then import it in `src/app/page.tsx` and insert where needed.
   - Update FAQ structured data: edit `src/content/faqs.ts` and `src/lib/structuredData.ts` so the FAQ JSON-LD reflects content changes.

7. Debugging tips
   - If `next` isn't found when running `npm run dev`, ensure dependencies are installed (`npm install`) and run from repo root.
   - Runtime issues during `npm run dev` may be due to missing remote image domains or incorrect imports; check the console for stack traces and open the referenced file.
   - OpenNext dev helper: `next.config.ts` calls `initOpenNextCloudflareForDev()` — keep this in place for local dev to emulate Cloudflare context.

8. What *not* to change without review
   - `open-next.config.ts` & `wrangler.jsonc` — small tweaks (like adding caching) are OK, but large changes to worker bindings or assets should be reviewed.
   - API, image domain changes that affect production behavior should be validated with the staging preview (`npm run preview`) before deploy.

9. Where to look for more context
   - `README.md` contains project goals, commands, and image domain notes.
   - `src/types/content.ts` for data shapes expected by components.

If anything here is unclear or you want the instructions tailored (for example to prefer `pnpm` instead of `npm`, or include testing commands), tell me what to adjust and I'll update this file.
