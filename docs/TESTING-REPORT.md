# Testing & Quality Assurance Report

All automated checks and browser verifications were executed after the final source code edit on **16 December 2026**.

## 1. Static Analysis & Build Verification

| Check | Command | Outcome | Details |
| --- | --- | --- | --- |
| TypeScript Type Check | `npm run typecheck` (`tsc --noEmit`) | **Passed** | 0 errors across `strict: true` configuration |
| ESLint | `npm run lint` (`eslint .`) | **Passed** | 0 errors, 0 warnings (`eslint-config-next/core-web-vitals` + `typescript`) |
| Production Build | `npm run build` (`next build`) | **Passed** | 40/40 static routes & SSG pages built in 6.8s with zero errors |

## 2. Route, Metadata, Link & Asset Integrity (`scripts/verify-routes.mjs`)

Executed against a running production server (`next start`):

- **36/36 indexable/content routes** returned HTTP `200` (including all 28 static app routes and 8 dynamic `/blog/[slug]` SSG pages).
- **`/this-page-does-not-exist-404`** returned HTTP `404` via custom `app/not-found.tsx`.
- **`/sitemap.xml`** returned HTTP `200` with valid `<urlset>` containing all static routes and blog posts.
- **`/robots.txt`** returned HTTP `200` with valid `User-Agent` and `Sitemap` directives.
- **Unique SEO metadata**: Confirmed 0 duplicate `<title>` tags, 0 duplicate `<meta name="description">` tags, 100% presence of `<link rel="canonical">`, and exactly `1` `<h1>` per route.
- **Structured data**: Verified every `<script type="application/ld+json">` block parsed cleanly as valid JSON across all 36 routes.
- **Internal links & local assets**: Verified 0 broken internal `href` targets and 0 missing `/images/...` files on disk.

## 3. Responsive Layout & Browser Interaction Checks (Headless Chrome CDP)

Verified against `next start` using headless Google Chrome across all 7 required breakpoints (`scrollWidth <= innerWidth` check for horizontal overflow):

| Viewport Width | `scrollWidth` | `innerWidth` | Horizontal Overflow |
| --- | --- | --- | --- |
| `320px` | 320 | 320 | None (Pass) |
| `375px` | 375 | 375 | None (Pass) |
| `390px` | 390 | 390 | None (Pass) |
| `768px` | 753 | 768 | None (Pass) |
| `1024px` | 1009 | 1024 | None (Pass) |
| `1440px` | 1425 | 1440 | None (Pass) |
| `1920px` | 1905 | 1920 | None (Pass) |

### Interactive & Console Verification
- **Console / Runtime Errors**: `0` console errors or uncaught exceptions observed.
- **Gallery (`/gallery`)**: Category filter tab `"Sports"` narrowed displayed images from `18` to `5`; clicking an image opened the accessible `[role="dialog"]` lightbox; pressing `Escape` closed the lightbox.
- **Blog Search (`/blog`)**: Entering `"Cambridge"` into `#blog-search` filtered the `8` articles down to the `1` matching curriculum guide.
- **Admission Enquiry Form (`/admissions/enquiry`)**: Submitting an empty form triggered `4` accessible `[role="alert"]` validation error messages (Parent Name, Email, Phone, Demonstration Consent).

## 4. Lighthouse Verification

- **Desktop**: Performance `98`, Accessibility `100`, Best Practices `100`, SEO `69` (`is-crawlable` only, due to intentional assessment `noindex`).
- **Mobile**: Performance `74` (on final run; `90` on initial uncontended run), Accessibility `100`, Best Practices `100`, SEO `69` (`is-crawlable` only).
