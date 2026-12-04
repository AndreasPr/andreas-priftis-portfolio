# Andreas Priftis — Software Engineering Portfolio

Personal engineering portfolio for **Andreas Priftis** (Full-Stack Software Engineer · Applied AI, Distributed Systems & Cloud Architecture), built for production deployment at **[https://andreaspriftis.com](https://andreaspriftis.com)**.

- **Repository**: [https://github.com/AndreasPr/andreas-priftis-portfolio](https://github.com/AndreasPr/andreas-priftis-portfolio)
- **Production Site**: [https://andreaspriftis.com](https://andreaspriftis.com)

## Architecture & Tech Stack

- **Framework**: React 19 + Vite 8 (TypeScript SPA, bundled to static `dist/`)
- **Routing**: React Router v7 (`BrowserRouter` with lazy-loaded route chunks)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Data Visualization**: `motion`, `recharts`, `lucide-react`
- **Build-Time SEO & Asset Pipeline**: `tsx scripts/generate-seo-assets.ts` generates `sitemap.xml`, `robots.txt`, `feed.xml`, `llms.txt`, `llms-full.txt`, `portfolio.json`, `site.webmanifest`, favicons, and 1200×630 Open Graph PNG cards (`@resvg/resvg-js`) from the centralized content layer before `vite build`.

## Prerequisites

- **Node.js**: `>=22.12.0` (or `^20.19.0`; pinned to `22` in `.nvmrc`)
- **Package Manager**: Bun (`1.4+`, tracked via `bun.lock`) or npm (`10+`)

## Local Development

```bash
# Install dependencies (Bun)
bun install

# Start development server on http://localhost:3000
bun run dev
```

Or with npm:

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `bun run dev` | Start Vite dev server on port `3000` |
| `bun run generate:seo` | Regenerate `sitemap.xml`, `robots.txt`, `feed.xml`, `llms*.txt`, `portfolio.json`, icons, and OG PNGs |
| `bun run build` | Run SEO generator and compile production bundle into `dist/` |
| `bun run preview` | Preview the built `dist/` bundle locally |
| `bun run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `bun run test` | Execute data-integrity, brand-asset, and SEO/security test suites |

## Content & Privacy Model

- Structured portfolio records live in `src/data/*`, and technical articles live in `src/content/blog/*.mdx`.
- Only `status: published` blog articles are emitted into `/blog`, `sitemap.xml`, `feed.xml`, `llms.txt`, and `llms-full.txt`.
- **Public Resume PDF**: Place an approved, phone-number-redacted PDF at `public/resume.pdf`. The `/resume` route verifies at runtime whether `/resume.pdf` returns `application/pdf` and hides the Download PDF control when no public PDF is uploaded. Do not commit unredacted private CVs or raw CSV exports.
