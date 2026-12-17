# Image Sources & Optimization Manifest

All photographs, portraits, and brand assets used in this redevelopment prototype were sourced exclusively from the official Ecole Globale International Girls' School media repository (`https://www.ecoleglobale.com/` / official Payload CMS Cloudinary CDN `res.cloudinary.com/dzpi2dpkl`) for educational assessment evaluation only. No stock images (Unsplash/Pexels) or AI-generated photographs are used.

## Asset Processing Workflow

1. **Source verification**: Identified 77 approved media URLs directly from `https://www.ecoleglobale.com/`.
2. **Local download & conversion**: Downloaded via `scripts/fetch-and-optimize-images.mjs` and converted all photographs into optimized `.webp` using `sharp` (preserving `.png` only for the transparent brand logo and favicon).
3. **Resizing & compression**: Resized assets to match display layout dimensions (e.g., 1200x675 for widescreen hero/banners, 675x450–1000x667 for cards, 300x300–400x400 for portraits).
4. **Runtime delivery**: Served via `next/image` with automatic AVIF/WebP negotiation, responsive `srcset`, explicit aspect ratios/containers to prevent CLS, `priority` + `fetchPriority="high"` exclusively on the above-the-fold hero image, and lazy loading below the fold.
5. **Machine-readable manifest**: Full exact dimensions, file sizes, and original Cloudinary source URLs for every file are stored in [`data/image-manifest.json`](../data/image-manifest.json).

## Directory Organisation

- `public/images/brand/` — Official school logo (`4.1 KB`) and favicon (`16.1 KB`)
- `public/images/campus/` — 40-acre campus architecture (`206.4 KB` source WebP; served at `~25–140 KB` via `next/image` AVIF/WebP), inner walkways, grounds, and facilities
- `public/images/academics/` — Smart classrooms, CBSE/Cambridge result visuals, convocation, and alumnae pathways
- `public/images/boarding/` — Six boarding houses, pastoral mentors, dining hall, infirmary, safety & wellbeing, and daily student life
- `public/images/sports/` — Olympic-size swimming pool, shooting range, equestrian arena, tennis, squash, basketball, athletics, and champions
- `public/images/leadership/` — Verified executive and department head portraits (Mr. Amarjeet Juneja, Ms. Puja Pant, Ms. Kanchan Khandke, Ms. Sohni Juneja, Mr. Varun Kumar, Ms. Pooja S. Dixit, Ms. Nidhi Singh, Ms. Toral Sharan, Ms. Richa Joshi, Mr. Shiv Lal Dogra, Mr. Virender Singh)
- `public/images/events/` — Yale MUN delegation, international exchange, Finishing School dining etiquette, performing arts, debate, music, pottery, and photography clubs
- `public/images/testimonials/` — Attributed portraits for published parent, alumna, and faculty testimonials
- `public/images/blog/` — Editorial update assets from official news feeds
