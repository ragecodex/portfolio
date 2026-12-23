# AGENTS.md

## Project principles

- Write all new application code, tests, and project tooling in TypeScript. Use the existing Node.js/npm toolchain. Do not introduce Python or another implementation language or runtime. Use other formats only where required for configuration, documentation, or static assets.

- This is a professional portfolio for recruiters, clients, and engineering peers. Prioritize clear, factual content, a minimalist dark design, accessibility, and fast loading over technical novelty.
- Keep the site static-first: Next.js App Router, React, strict TypeScript, and Tailwind CSS. Cloudflare Pages serves the `out/` static export; do not introduce server-only runtime features, a database, or a CMS without an explicit requirement.
- Use Server Components by default. Limit client components to interactions that need browser APIs or state. Prefer simple, native browser behavior and existing dependencies.
- Keep changes focused and maintainable. Check the current implementation, `package.json`, and CI configuration rather than relying on old examples or hard-coded dependency versions in documentation.

## Content and UI

- `src/content/` is the source of truth for portfolio content, with matching types in `src/types/`. Update data there instead of duplicating it in components. Do not invent career claims, metrics, or credentials.
- Keep `src/app/page.tsx` focused on section composition; put reusable layout and section UI in `src/components/layout/` and `src/components/sections/`. Keep section IDs and `Header.tsx` navigation targets synchronized.
- Use Tailwind utilities and existing shared styles in `src/app/globals.css`. Preserve responsive mobile-first layouts, semantic HTML, keyboard access, visible focus, adequate contrast (WCAG AA), descriptive image alternatives, and reduced-motion support.
- Prefer lightweight, reliable assets. Static export has no Next.js image optimization server; verify that image sources and sizes work in `out/`.
- Keep page metadata, canonical URLs, structured data, sitemap, and robots rules consistent with public content and deployment intent. Do not expose secrets or introduce unnecessary tracking.

## Validation and delivery

- Use npm and the committed lockfile (`npm ci`); use the Node.js version specified in `package.json`. Keep dependency changes intentional and update the lockfile with the manifest.
- Add or update colocated Vitest/React Testing Library tests for new behavior and bug fixes. Test observable behavior rather than implementation details. Preserve the configured 80% coverage thresholds for lines, functions, branches, and statements.
- Before completing code changes, run `npm run type-check`, `npm run lint`, `npm run test:coverage`, and `npm run build`. For UI changes, also check the affected behavior on mobile and desktop, including keyboard navigation. Report checks that could not be run or failed.
- Keep the static export deployable to Cloudflare Pages and preserve CI quality and security gates. Do not deploy, change release versions, or create tags unless requested.
