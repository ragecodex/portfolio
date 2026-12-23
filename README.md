# Ragib Smajic Portfolio

A modern, minimalist portfolio website built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- 🚀 Built with Next.js 16 (App Router) and TypeScript
- 🎨 Styled with Tailwind CSS 4
- 📱 Fully responsive design
- ⚡ Static Site Generation (SSG) for optimal performance
- 🔍 SEO optimized with structured data
- ✨ Interactive UI elements and animations
- 🧪 Vitest-based component and content rendering tests with coverage enforcement

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Deployment:** Cloudflare Pages

## Getting Started

### Prerequisites

- Node.js 24+
- npm

### Installation

```bash
# Install dependencies
npm ci

# Run development server
npm run dev

# Run tests locally
npm run test

# Run tests once and collect coverage
npm run test:coverage

# Build for production
npm run build

# Preview the static production export
npx serve out
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
│   ├── layout/      # Layout components (Footer, Header)
│   └── sections/    # Page sections (Hero, Experience, etc.)
├── content/         # Content data (TypeScript files)
└── types/           # TypeScript type definitions

public/              # Static assets
AGENTS.md            # Project principles and development guidelines
```

## Content Management

Content is managed through TypeScript files in `src/content/`:

- `profile.ts` - Personal information and social links
- `experience.ts` - Work experience and roles
- `education.ts` - Educational background
- `languages.ts` - Language proficiency
- `technologies.ts` - Technical skills
- `projects.ts` - Featured projects

## Testing

The project uses Vitest with React Testing Library for component and content-rendering tests.

- Tests live alongside the components they cover, for example [src/components/sections/About.test.tsx](src/components/sections/About.test.tsx)
- The suite validates that content from [src/content](src/content) is rendered correctly in the UI
- Coverage is collected with Vitest V8 and the workflow fails if global coverage drops below the configured threshold

Useful commands:

```bash
npm run test
npm run test:coverage
```

### Browser tests

Playwright serves the production export from `out/` on `127.0.0.1:4173`. It checks desktop and mobile navigation, keyboard interactions, the contact dialog, image assets, the custom 404 page, and automated WCAG checks with axe.

```bash
# After npm ci, install Chromium once (Linux may require --with-deps)
npx playwright install --only-shell chromium
npm run build
npm run test:e2e
```

Rebuild after changing the site. To run just the mobile checks, use `npm run test:e2e -- --project=mobile`. CI runs both projects against the same files it uploads for deployment.

## Deployment

GitHub Actions runs quality checks and builds the static export for every pull request and push to `main`. Production deployment to Cloudflare Pages is controlled by the version in `package.json`.

Opening or updating a pull request from a feature branch in this repository creates a Cloudflare Pages preview after CI passes. The preview uses the feature branch's alias and is available from the deployment link in the pull request. Preview deployments require no version bump or release tag and leave the production site unchanged. Forks and Dependabot pull requests run CI without accessing deployment credentials.

To release a new version:

1. Increment the package version using `npm version patch --no-git-tag-version` (or `minor` / `major` as appropriate). Commit `package.json` and `package-lock.json` together.
2. Merge the version change into `main`. After quality checks succeed, GitHub Actions creates the annotated `v<version>` tag on the validated commit and deploys its build artifact to Cloudflare Pages.
3. Check the release workflow and production deployment status. Subsequent pushes with the same version run CI and skip deployment.

If deployment fails after the tag is created, re-run the failed job in the original GitHub Actions run. The workflow retains the validated build artifact for 30 days and retries the same tagged commit while that version remains current. If a newer version has been released, use a new version for further changes. Never move an existing release tag.

The Cloudflare Pages production branch must be `main`. For a Git-integrated Pages project, turn off **Enable automatic production branch deployments** under **Settings → Build → Branch control** so GitHub Actions controls releases. The workflow verifies these settings before releasing. Direct Upload projects do not have automatic Git deployments.

## License

© 2026 Ragib Smajic. All rights reserved.

The TypeScript E2E server uses Node.js and a temporary self-signed certificate, listens only on loopback, and serves preloaded export files. Playwright accepts that certificate in its test configuration.

### Static analysis and formatting

Run `npm run lint`, `npm run type-check`, and `npm run format:check` before submitting changes. Run `npm run format` to apply formatting. CI runs these checks on every pull request.

The lint rules check promise handling and unsafe assignments using TypeScript's project service. They limit cyclomatic complexity to 15 and nesting depth to 4 in application code. Content and types cannot import app or component modules. Next.js checks server and client boundaries during the build. These limits are starting points and should be revisited when they obstruct clear code.

Run `npm run check:unused` to detect unused files, exports and dependencies, and `npm run check:cycles` to check source imports for cycles. CI runs both checks. Use `npm run report:duplication` and `npm run report:function-size` for non-blocking review reports. The initial duplication scan found no matches at eight lines and 70 tokens. The 60-line function report flagged eight functions, including JSX and tests, so its results need review in context.

### Client JavaScript measurement

For issue #52, compare the unique external JavaScript files referenced by `out/index.html` in production static builds before and after the refactor. The baseline referenced 10 files totaling 611,734 bytes raw or 191,993 bytes when each file was gzip-compressed. The refactor references 9 files totaling 601,281 bytes raw or 188,269 bytes gzip, a reduction of 10,453 raw bytes and 3,724 gzip bytes (1.94%). These totals include framework code and exclude inline scripts and React Server Component payloads. They measure build output, rather than observed network transfer.

About, Footer, and project content render on the server. ContactControl shares the contact trigger and modal state, while ProjectCards retains only expansion state and receives server-rendered content. Native disclosure was considered, but the existing button-based interaction preserves the current accordion behavior and accessibility contracts.

### CI runtime and dependency maintenance

Node.js 26.15.1 is pinned in `package.json` under `volta.node`. Both CI setup-node steps read that file. Update this pin in a reviewed PR and run the existing quality, build, browser, and release workflow checks before merging. Dependabot checks npm dependencies and GitHub Actions weekly, grouping compatible development dependency updates and limiting open PRs.

Run `npm run build` followed by `npm run test:lighthouse` to audit the production export. Set `CHROME_PATH` to your Chromium executable if it is not found automatically. The initial three mobile Lighthouse runs scored performance 77, 67, and 90, accessibility 100 in every run, and largest contentful paint 2.83–3.25 seconds. Measurements were collected on the Cloud runner while other checks were running. Initial blocking budgets use median performance of at least 65, accessibility 100, and largest contentful paint at most four seconds. Reassess these thresholds after observing GitHub runner results.

CI retains Lighthouse JSON/HTML reports, the Playwright HTML report, and failure screenshots/traces for seven days. Reports are uploaded even when a browser check fails. These local reports are not published to a third-party Lighthouse server. Existing coverage thresholds and the moderate-severity npm audit gate remain enforced.

Lighthouse CI 0.18.0 requires a compatibility patch for the security override to `open` 11. The TypeScript postinstall script applies the patch and fails if the upstream code changes unexpectedly. Reassess and remove the override and patch when Lighthouse CI supports a fixed version directly.

The GitHub Actions run summary displays Lighthouse scores and Playwright pass/fail counts directly. Download the `browser-reports` artifact for the full interactive reports, failure screenshots, and traces.

### Preview the production export

Run `npm ci`, `npm run build`, then `npm run preview` (or `npm start`). Open `https://127.0.0.1:4173`. The local-only HTTPS server uses an ephemeral self-signed certificate, so browsers will display a certificate warning. It serves the built `out/` directory with the custom 404 response and does not run a Next.js application server. Stop it before starting Playwright, which uses the same preview command and port.

Tailwind 4 discovers source files from its CSS-first setup in `src/app/globals.css`. The unused legacy Tailwind configuration has been removed. Knip validates direct dependency usage as part of CI; the obsolete lint dependencies were already removed in #51.

### Generated CV and project case studies

The CV uses the existing profile, experience, projects, technologies, education and language data in `src/content/`. `src/content/cv.ts` selects the technology summary. The two-page A4 template lives at `/cv.html` in the static export. It uses selectable text, tagged PDF output, linked contact details, and a restrained teal accent. Review the generated CV before merging changes to career content.

Install Chromium once with `npx playwright install --with-deps --only-shell chromium`. `npm run build` exports Next.js and then runs the TypeScript Playwright generator to write `out/ragib-smajic-cv.pdf`. CI installs Chromium before every build and regenerates the PDF from that build's content. No generated PDF is committed. Use `npm run generate:cv` to regenerate it after a completed export. Keep port 4173 free for the local export server. Generation fails when the two-page content overflows.

The homepage opens a CV preview dialog with a PDF download link. Expanded project cards include conceptual architecture flows and engineering decisions derived from the existing case studies, without adding new delivery metrics or client details. The CV selects three responsibilities per role to keep the first page concise; the website retains the full experience detail.
