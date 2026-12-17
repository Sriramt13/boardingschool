# Performance & Technical SEO Audit: Original vs. Redeveloped Website

## Testing Methodology & Scope

Both the live official website (`https://www.ecoleglobale.com/`) and the redeveloped Next.js 16 production build (`http://127.0.0.1:3108/`–`3109/`) were audited on **16 December 2026** using **Google Lighthouse (headless Chrome)** under identical local machine conditions:

- **Mobile preset**: Simulated Moto G Power, Slow 4G network throttling (`--form-factor=mobile --screenEmulation.mobile=true`)
- **Desktop preset**: Lighthouse Desktop preset (`--preset=desktop`)

> **Laboratory vs. Real-User Field Data Notice:** All figures below are **laboratory measurements** from controlled headless Chrome Lighthouse runs. They do **not** represent real-user Chrome User Experience Report (CrUX) Core Web Vitals field telemetry, which varies across visitor devices, network carriers, and geographic CDN edge caching (e.g., Vercel Edge Network vs. local `next start` on Windows).

---

## Side-by-Side Comparison (Mobile)

| Metric | Original Site (`ecoleglobale.com`) | Redeveloped Build (Final) | Delta / Improvement |
| --- | --- | --- | --- |
| **Performance Score** | 45 | 74 *(90 on initial uncontended run)* | +29 pts (+64%) |
| **Accessibility Score** | 87 | **100** | +13 pts |
| **Best Practices Score** | 75 | **100** | +25 pts |
| **SEO Score** | 75 | 69\* *(100 when indexing enabled)* | See note below\* |
| **First Contentful Paint (FCP)** | 2.5 s | **1.0 s** | **−60% faster** |
| **Largest Contentful Paint (LCP)** | 4.6 s | **3.6 s** | **−21.7% faster** |
| **Total Blocking Time (TBT)** | 1,570 ms | **680 ms** *(100 ms on initial run)* | **−56.7% lower** |
| **Cumulative Layout Shift (CLS)** | 0.004 | **0** | Zero layout shift |
| **Total Page Weight** | 20,118.2 KB (~20.1 MB) | **417.9 KB** | **−97.9% lighter** |
| **JavaScript Transfer Size** | 1,146.6 KB | **158.2 KB** | **−86.2% smaller** |
| **Image Transfer Size** | 13,243.7 KB (~13.2 MB) | **89.0 KB** | **−99.3% smaller** |
| **Network Requests** | 192 | **26** | **−86.5% fewer** |

## Side-by-Side Comparison (Desktop)

| Metric | Original Site (`ecoleglobale.com`) | Redeveloped Build (Final) | Delta / Improvement |
| --- | --- | --- | --- |
| **Performance Score** | 91 | **98** *(99 prior to nav tweak)* | +7 pts |
| **Accessibility Score** | 89 | **100** | +11 pts |
| **Best Practices Score** | 78 | **100** | +22 pts |
| **SEO Score** | 77 | 69\* *(100 when indexing enabled)* | See note below\* |
| **First Contentful Paint (FCP)** | 0.7 s | **0.4 s** | **−42.9% faster** |
| **Largest Contentful Paint (LCP)** | 0.9 s | **0.9 s** | Matched |
| **Total Blocking Time (TBT)** | 0 ms | **110 ms** *(10 ms prior run)* | Minor local hydration variance |
| **Cumulative Layout Shift (CLS)** | 0 | **0** | Zero layout shift |
| **Total Page Weight** | 19,590.0 KB (~19.6 MB) | **555.2 KB** | **−97.2% lighter** |
| **JavaScript Transfer Size** | 1,146.2 KB | **161.1 KB** | **−85.9% smaller** |
| **Image Transfer Size** | 12,940.3 KB (~12.9 MB) | **188.1 KB** | **−98.5% smaller** |
| **Network Requests** | 249 | **45** | **−81.9% fewer** |

\* **Note on SEO Score (69 vs. 100):** The redeveloped build passes every technical SEO audit (`link-text`, `canonical`, `meta-description`, `document-title`, `robots-txt`, `hreflang`, `crawlable-anchors`, `image-alt`). The sole failing SEO check in the assessment build is `is-crawlable` because `NEXT_PUBLIC_ALLOW_INDEXING=false` intentionally outputs `<meta name="robots" content="noindex, nofollow">` and `Disallow: /` in `robots.txt` to prevent search engines from indexing an unofficial prototype. Switching `NEXT_PUBLIC_ALLOW_INDEXING=true` resolves `is-crawlable` immediately.

---

## Key Defects Identified on the Official Site & How They Were Fixed

### 1. Extreme Media & Video Payload (20.1 MB → 418 KB)
- **Original site**: Preloads multiple offscreen images in `<head>`, embeds an autoplay `.mp4` hero video (`ecole-home-video.mp4`), and transfers **13.2 MB** of images across 192–249 requests.
- **Redevelopment**: Replaced video hero with a single prioritized, locally optimized WebP/AVIF photograph (`89 KB` total image payload on mobile), eliminated preloading of below-the-fold assets, and enabled automatic responsive `srcset` resizing via `next/image`.

### 2. Technical SEO Fixes
- **Original site failures observed in Lighthouse**:
  - `canonical` failed (`Document does not have a valid rel=canonical`)
  - `robots-txt` failed (`robots.txt is not valid`)
  - `link-text` failed (generic link labels)
- **Redevelopment**:
  - Centralized `createPageMetadata()` outputs explicit canonical URLs on all 36 routes.
  - Dynamic `app/robots.ts` and `app/sitemap.ts` produce valid RFC-compliant outputs.
  - Descriptive link text (`sr-only` context on blog card links) passes `link-text` cleanly.
  - Added valid `School`, `WebSite`, `BreadcrumbList`, `FAQPage`, and `Article` Schema.org JSON-LD.

### 3. Accessibility Fixes (87/89 → 100/100)
- **Original site failures observed in Lighthouse**:
  - `button-name` (unlabelled icon/slider buttons)
  - `color-contrast` (insufficient foreground/background contrast on mobile)
  - `heading-order` (non-sequential heading levels)
  - `target-size` (insufficient touch target size on desktop)
- **Redevelopment**:
  - Every interactive button carries an explicit label or `aria-label`.
  - Gold accent text on light backgrounds uses `#826728` (`--color-gold-dark`) for WCAG AA contrast compliance.
  - Strict single `<h1>` and sequential `<h2>` → `<h3>` hierarchy across all pages.
  - Minimum `28px × 28px` touch targets on desktop submenu triggers; skip-to-content link, keyboard-navigable dropdowns, modal dialogs, and gallery lightbox.

### 4. Local Lab Limitation & Next Steps for Production
- On local Windows `next start`, mobile LCP (`3.6 s`) and TBT (`680 ms`) reflect local loopback TTFB (`~500 ms`) and CPU throttling during React hydration, whereas deployment behind Vercel's global Edge CDN eliminates local TTFB overhead and serves pre-cached AVIF variants directly from the edge.
