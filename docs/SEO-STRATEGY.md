# Technical & On-Page SEO Strategy

## 1. Keyword Architecture & Search Intent Separation

- **Primary Target Keyword**: `Boarding Schools in Dehradun`
- **Secondary Keywords**: Girls boarding school in Dehradun, International boarding school in Dehradun, CBSE boarding schools in Dehradun, Cambridge schools in Dehradun, Residential schools in Dehradun, Ecole Globale International Girls School.

To avoid keyword cannibalisation, the architecture separates search intent cleanly:

| URL | Target Search Intent |
| --- | --- |
| `/` | Brand + commercial girls' boarding school overview (`Girls Boarding Schools in Dehradun \| Ecole Globale`) |
| `/boarding-schools-in-dehradun` | Informational parent comparison guide (`Boarding Schools in Dehradun — Complete Parent Guide`) |
| `/academics/cbse` | Curriculum-specific query (`CBSE Boarding School in Dehradun (Grades IV–XII)`) |
| `/academics/cambridge` | International board query (`Cambridge Schools in Dehradun (IGCSE & A Level)`) |
| `/admissions/fee-structure` | Transparent fee breakdown (`Fee Structure 2027–28 \| Ecole Globale`) |
| `/blog/[slug]` | Long-tail informational parent queries (8 dedicated guides) |

## 2. Technical SEO Implementation

- **Static Site Generation (SSG)**: All 36 routes (including `/blog/[slug]` via `generateStaticParams`) pre-render to static HTML for instant crawler parsing and zero server cold-start latency.
- **Unique Metadata & Canonicals**: Centralized `createPageMetadata()` in `lib/seo.ts` generates unique `<title>`, `<meta name="description">`, canonical `<link rel="canonical">`, Open Graph, and Twitter/X cards for every route.
- **Heading Hierarchy**: Exactly one primary `<h1>` per page with logical `<h2>`/`<h3>` nesting.
- **Crawlability & Sitemaps**: Dynamic `app/sitemap.ts` outputs all static routes and blog articles; `app/robots.ts` mirrors the deployment indexing policy.
- **Custom 404**: `app/not-found.tsx` returns HTTP `404` status for invalid URLs with helpful internal navigation.

## 3. Structured Data (Schema.org JSON-LD)

Implemented in `lib/schema.ts` and `components/seo/JsonLd.tsx` using only verified, visible data (zero fabricated ratings or aggregate reviews):

- `School` & `WebSite` on every page via `app/layout.tsx`
- `BreadcrumbList` automatically generated via `components/ui/Breadcrumbs.tsx`
- `FAQPage` on `/`, `/faq`, and `/boarding-schools-in-dehradun`
- `Article` on `/blog/[slug]`

## 4. Assessment Deployment & Production Migration Plan

### Default Assessment Protection (`noindex`)

Because this repository is an **unofficial internship assessment prototype**, `NEXT_PUBLIC_ALLOW_INDEXING` defaults to `false` (`.env.example`):

- Every route outputs `<meta name="robots" content="noindex, nofollow">`
- `robots.txt` outputs `Disallow: /`

### Production Activation & Google Search Console Checklist (Post-Authorization)

1. Set `NEXT_PUBLIC_SITE_URL=https://www.ecoleglobale.com` and `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel environment variables.
2. Verify domain ownership in Google Search Console via DNS TXT record.
3. Submit `https://www.ecoleglobale.com/sitemap.xml` in Search Console and inspect key routes (`/`, `/boarding-schools-in-dehradun`, `/admissions`, `/academics/cbse`, `/academics/cambridge`).
4. Configure **301 permanent redirects** in `next.config.ts` (`redirects()`) to preserve existing URL equity from the current Payload/Next.js URLs:
   - `/about-us/about-school` → `/about`
   - `/about-us/vision-mission` → `/about/vision-mission`
   - `/team` → `/about/leadership`
   - `/academic/about-cbse-programme` → `/academics/cbse`
   - `/academic/about-cie-programme` → `/academics/cambridge`
   - `/academic/placements` → `/academics/results`
   - `/admission/admission-procedure` → `/admissions/process`
   - `/admission/fees-structure` → `/admissions/fee-structure`
   - `/pastoral-care/overview` → `/boarding-life/pastoral-care`
   - `/student-life/safety-well-being` → `/boarding-life/safety-wellbeing`
   - `/student-life/athletic-excellence` → `/sports`
   - `/campus-and-facilities` → `/campus/facilities`
   - `/latest-updates` → `/blog`
   - `/alumnae` → `/alumni`
   - `/contact-us` → `/contact`
