import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { GalleryClient } from '@/components/gallery/GalleryClient';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { GALLERY_IMAGES } from '@/data/gallery';

export const metadata = createPageMetadata({
  title: 'Campus Photo Gallery | Ecole Globale International Girls’ School',
  description:
    'Browse original photographs of Ecole Globale’s 40-acre Dehradun campus, smart classrooms, boarding houses, Olympic pool, shooting range, and cultural events.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Tour"
        title="Campus Photo Gallery"
        subtitle="Filter original campus photography by category and select any image for a keyboard-accessible preview."
        breadcrumbs={[{ name: 'Photo Gallery', path: '/gallery' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient images={GALLERY_IMAGES} />
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
