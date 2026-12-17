# Ecole Globale International Girls' School — Website Redevelopment

> **Notice:** This project is an **unofficial frontend redevelopment prototype** created for a software engineering and technical SEO internship assessment. It is not the official admissions or fee-payment portal of Ecole Globale International Girls' School. For official admissions and enquiries, visit [ecoleglobale.com](https://www.ecoleglobale.com/) or [ecoleglobaleadmissions.com](https://ecoleglobaleadmissions.com/).

## Assessment Objective

Redevelop the digital presence of **Ecole Globale International Girls' School, Dehradun** with a focus on:

- Measurable page-load speed and Core Web Vitals improvements over the live site
- Strong technical and on-page SEO targeting `"Boarding Schools in Dehradun"` and related parent queries
- Editorial, trustworthy international school branding (`#14283F` navy, `#B99A55` gold, `#F8F6F0` warm ivory)
- WCAG 2.2 AA accessibility and keyboard navigation
- Responsive layouts tested from `320px` to `1920px`
- Original school photography locally optimized in WebP/AVIF

## Technology Stack

- **Framework**: Next.js 16 (App Router, React Server Components by default, Static Site Generation)
- **Language**: TypeScript 5 (`strict: true`)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React (tree-shaken SVG icons)
- **Fonts**: `next/font/local` hosting `Playfair Display` and `Inter` variable `.woff2` files locally
- **Image Optimization**: `sharp` build-time WebP optimization + `next/image` runtime AVIF/WebP delivery
- **Linting & Type Checking**: ESLint 9 (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`) + `tsc --noEmit`

## Website Routes (29 Route Templates / 36+ Static Pages)

- `/` — Editorial Homepage (17 structured sections)
- `/about`, `/about/leadership`, `/about/vision-mission`
- `/academics`, `/academics/cbse`, `/academics/cambridge`, `/academics/results`
- `/boarding-life`, `/boarding-life/pastoral-care`, `/boarding-life/safety-wellbeing`
- `/campus`, `/campus/facilities`
- `/sports`, `/student-life`, `/internationalism`
- `/admissions`, `/admissions/process`, `/admissions/fee-structure`, `/admissions/enquiry`
- `/gallery` (category filters + keyboard-accessible lightbox)
- `/achievements`, `/alumni`
- `/blog`, `/blog/[slug]` (8 parent resource guides with search & category filters)
- `/boarding-schools-in-dehradun` (dedicated parent SEO resource page)
- `/faq`, `/contact`, `/privacy-policy`
- Custom `404` (`app/not-found.tsx`), dynamic `sitemap.xml`, and `robots.txt`

## Installation & Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Production Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
node scripts/verify-routes.mjs
```

## Folder Structure

```text
├── app/                   # Next.js App Router pages, layout, sitemap, robots, 404
├── components/            # Modular UI, layout, admissions, gallery, blog & SEO components
├── data/                  # Verified school, leadership, academics, facilities, FAQ & blog data
├── lib/                   # SEO metadata helper, Schema.org JSON-LD builders & utilities
├── public/images/         # 77 locally optimized original school images
├── scripts/               # Image optimization & route/SEO verification scripts
└── docs/                  # SEO strategy, audit report, image manifest & testing report
```

## Documentation Deliverables

- [`docs/SEO-STRATEGY.md`](docs/SEO-STRATEGY.md) — Keyword architecture, Schema.org JSON-LD, noindex protection & migration redirects
- [`docs/PERFORMANCE-SEO-AUDIT.md`](docs/PERFORMANCE-SEO-AUDIT.md) — Measured Lighthouse comparison: original website vs redeveloped build
- [`docs/IMAGE-SOURCES.md`](docs/IMAGE-SOURCES.md) — Official source attribution and optimization manifest (`data/image-manifest.json`)
- [`docs/TESTING-REPORT.md`](docs/TESTING-REPORT.md) — TypeScript, ESLint, build, route, link, interactive & responsive verification results

## Deployment (Vercel)

1. Push repository to GitHub and import into Vercel.
2. Configure environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` — Deployment URL
   - `NEXT_PUBLIC_ALLOW_INDEXING` — Keep `false` for assessment previews (`noindex, nofollow` + `Disallow: /`). Set to `true` only upon official school authorization.

## Known Limitations

- **Frontend-only assessment**: Enquiry and campus visit forms perform client-side validation for demonstration only and do not persist or transmit personal information; users are directed to `https://ecoleglobaleadmissions.com/` for real submissions.
- **Laboratory vs. field data**: Performance scores in `docs/PERFORMANCE-SEO-AUDIT.md` reflect controlled headless Chrome Lighthouse laboratory runs rather than CrUX real-user field telemetry.
