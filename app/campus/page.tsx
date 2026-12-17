import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Campus & Infrastructure (40 Acres) | Ecole Globale Dehradun',
  description:
    'Explore Ecole Globale’s 40-acre campus in Dehradun: smart academic blocks, laboratories, library, auditorium, Clock Tower, lakes, and sports complexes.',
  path: '/campus',
  image: '/images/campus/ecole-globale-campus-architecture.webp',
});

export default function CampusPage() {
  return (
    <>
      <PageHero
        eyebrow="Village Horawalla, Dehradun"
        title="Campus and Infrastructure"
        subtitle="Forty acres of serene Doon Valley greenery where timeless campus landmarks and contemporary academic and athletic facilities live in harmony."
        image="/images/campus/ecole-globale-campus-architecture.webp"
        imageAlt="Architecture and landscaped lawns of Ecole Globale campus"
        breadcrumbs={[{ name: 'Campus', path: '/campus' }]}
        ctaLabel="Explore All Facilities"
        ctaHref="/campus/facilities"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Architectural Sanctum"
              title="Spaces Crafted for Reflection, Inquiry, and Belonging"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Spread across 40 acres (161,874 sq. m.), Ecole Globale&apos;s campus pairs
              purpose-built academic, residential, and sporting architecture with tree-lined
              boulevards, serene lakes, fountains, and landscaped gardens.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Campus landmarks—including the majestic Banyan tree and Buddha statue, the iconic
              Clock Tower, and the Meditation Centre—create spaces where students pause, reflect,
              and form enduring memories.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/campus/facilities"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                <span>View Detailed Facilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery"
                className="rounded-sm border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
              >
                Photo Gallery
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm sm:col-span-2">
              <Image
                src="/images/campus/ecole-globale-inner-campus.webp"
                alt="Lush academic pathways on the Ecole Globale campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/campus/ecole-globale-campus-facilities.webp"
                alt="Campus academic facilities at Ecole Globale"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/campus/ecole-globale-campus-grounds.webp"
                alt="Open lawns and grounds of Ecole Globale Dehradun"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
