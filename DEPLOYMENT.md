# Production Deployment Guide (`andreaspriftis.com`)

---

## 1. Build & Framework Settings (Vercel)

This application is a static **React 19 + Vite 8** SPA (no Next.js runtime or Node server required). `vercel.json` is preconfigured for Vite and client-side routing:

- **Framework Preset**: `Vite`
- **Node.js Version**: `22.x` (matches `.nvmrc` and `package.json` `engines`)
- **Install Command**: `bun install --frozen-lockfile` (or Vercel default auto-detected from `bun.lock`)
- **Build Command**: `bun run build` (or `npm run build`) — runs `tsx scripts/generate-seo-assets.ts && vite build`
- **Output Directory**: `dist`
- **Environment Variables**: None strictly required for production. `https://andreaspriftis.com` is the default canonical URL in `src/data/siteConfig.ts` and `scripts/generate-seo-assets.ts`. You may optionally set `VITE_SITE_URL=https://andreaspriftis.com` in Vercel Production Environment Variables.

---

## 2. GitHub & Vercel Setup

1. Push the clean repository to `https://github.com/AndreasPr/andreas-priftis-portfolio` on branch `main`.
2. In **Vercel → Add New → Project**, import `AndreasPr/andreas-priftis-portfolio`.
3. Confirm the detected Vite settings (`Build Command: bun run build` / `npm run build`, `Output Directory: dist`) and deploy.
4. Confirm GitHub Actions CI (`.github/workflows/ci.yml`) passes `lint`, `test`, `build`, and `bun audit`.

---

## 3. Custom Domain & Hostinger DNS Configuration

Configure `https://andreaspriftis.com` as the **primary canonical apex domain**:

1. In **Vercel → Project → Settings → Domains**:
   - Add `andreaspriftis.com` as the **Primary Domain**.
   - Add `www.andreaspriftis.com` and configure it to **Redirect (`308 Permanent Redirect`) to `https://andreaspriftis.com`**.
2. In **Hostinger → Domains → `andreaspriftis.com` → DNS / Nameservers**:
   - Remove any conflicting Hostinger parking `A`, `AAAA`, or `CNAME` records for `@` and `www`.
   - Create the DNS records specified by Vercel's Domain screen (standard Vercel values):
     - **Apex (`@`)**: `Type: A`, `Name: @`, `Points to: 76.76.21.21` *(or the exact Vercel-provided project Anycast IP shown in your Vercel dashboard)*, `TTL: 300` (or default).
     - **Subdomain (`www`)**: `Type: CNAME`, `Name: www`, `Target: cname.vercel-dns.com`, `TTL: 300` (or default).
3. Wait for DNS propagation and automatic Let's Encrypt TLS certificate issuance in Vercel.

---

## 4. Optional Public PDF Resume (`public/resume.pdf`)

No unredacted CV PDF is stored in this repository. To enable the **Download PDF** button on `/resume`:

1. Export a public version of your resume with private phone numbers and street addresses removed.
2. Save it as `public/resume.pdf` and push to `main`.
3. On `/resume`, the client performs a `HEAD /resume.pdf` check for `Content-Type: application/pdf` and reveals **Download PDF** automatically once present.

---

## 5. Post-Deployment Verification Checklist

After DNS propagates to `https://andreaspriftis.com`:

- Verify `https://andreaspriftis.com` loads over HTTPS with zero mixed-content or CSP console errors.
- Verify `http://andreaspriftis.com`, `http://www.andreaspriftis.com`, and `https://www.andreaspriftis.com` redirect cleanly to `https://andreaspriftis.com`.
- Test direct deep-link refreshes (SPA rewrite check): `/about`, `/projects/relaymark`, `/projects/ai-travel-agent`, `/certifications`, `/blog/hybrid-retrieval-reranking-travel-agent`, `/resume`, `/contact`, `/links`.
- Confirm HTTP `200` and `https://andreaspriftis.com` canonical URLs on:
  - `/sitemap.xml`
  - `/robots.txt`
  - `/feed.xml`
  - `/llms.txt`
  - `/llms-full.txt`
  - `/portfolio.json`
  - `/site.webmanifest`
  - `/og/og-home.png`
- Submit `https://andreaspriftis.com/sitemap.xml` in **Google Search Console**.
