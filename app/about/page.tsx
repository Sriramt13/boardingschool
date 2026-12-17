import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: "About Ecole Globale | Girls' Boarding School in Dehradun",
  description:
    'Learn about Ecole Globale International Girls’ School, established in 2012 on a 40-acre campus in the Doon Valley offering CBSE and Cambridge residential education.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Established 2012 · Dehradun"
        title="About Ecole Globale International Girls' School"
        subtitle="A 40-acre residential sanctuary in the Doon Valley dedicated to nurturing intellectually curious, compassionate, and confident young women from Grades IV to XII."
        image="/images/campus/ecole-globale-inner-campus.webp"
        imageAlt="Tree-lined campus avenue at Ecole Globale Dehradun"
        breadcrumbs={[{ name: 'About Us', path: '/about' }]}
        ctaLabel="Meet School Leadership"
        ctaHref="/about/leadership"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Institutional Heritage"
              title="Where Tranquillity Meets the Pursuit of Excellence"
            />
            <p className="mt-5 text-base leading-relaxed text-slate-muted">
              Founded in 2012 under the aegis of the {SCHOOL_INFO.trustName} by Mr. Amarjeet
              Juneja, {SCHOOL_INFO.name} was established to provide girls with a progressive,
              globally oriented residential education rooted in Indian values.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              A majestic statue of the Buddha beneath an ancient Banyan tree welcomes visitors to
              a campus spanning {SCHOOL_INFO.campusSize} ({SCHOOL_INFO.campusAreaSqM}) in Village
              Horawalla, near Sahaspur. Far from urban distractions, verdant lawns, serene lakes,
              and modern academic blocks create an inspiring atmosphere for learning and reflection.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Affectionately called <em>Ecoliers</em>, our students live and learn together across
              six structured boarding houses, choosing between the CBSE and Cambridge International
              pathways while engaging daily in compulsory sport, creative arts, and leadership.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/campus/ecole-globale-campus-architecture.webp"
                alt="Campus architecture of Ecole Globale International Girls School"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Key Facts"
            title="Verified Institutional Profile"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                CBSE Affiliation
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-navy">
                No. {SCHOOL_INFO.cbseAffiliationNo}
              </p>
              <p className="mt-1 text-sm text-slate-muted">
                School Code: {SCHOOL_INFO.cbseSchoolCode}
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                International Board
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-navy">Cambridge CAIE</p>
              <p className="mt-1 text-sm text-slate-muted">IGCSE &amp; AS/A Level pathways</p>
            </div>
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Residential Model
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-navy">
                {SCHOOL_INFO.boardingHousesCount} Boarding Houses
              </p>
              <p className="mt-1 text-sm text-slate-muted">1 Junior + 5 Senior Houses</p>
            </div>
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                EWISR 2026–27
              </p>
              <p className="mt-2 font-serif text-2xl font-semibold text-navy">Ranked #1</p>
              <p className="mt-1 text-sm text-slate-muted">Girls Boarding School in India</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about/vision-mission"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              <span>Vision &amp; Mission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about/leadership"
              className="inline-flex items-center gap-2 rounded-sm border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              <span>Leadership Team</span>
            </Link>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 rounded-sm border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              <span>Awards &amp; Recognition</span>
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
