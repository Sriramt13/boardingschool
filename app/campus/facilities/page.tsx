import Image from 'next/image';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { FACILITIES } from '@/data/facilities';

export const metadata = createPageMetadata({
  title: 'Campus Facilities — Labs, Library, Pool & Stables | Ecole Globale',
  description:
    'Inspect every facility on Ecole Globale’s Dehradun campus: smart classrooms, science labs, library, boarding houses, dining hall, infirmary, pool, and riding arena.',
  path: '/campus/facilities',
  image: '/images/campus/ecole-globale-campus-facilities.webp',
});

export default function CampusFacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="World-Class Infrastructure"
        title="Campus Facilities"
        subtitle="Every academic, residential, medical, artistic, and athletic space on campus is engineered for safety, learning, and holistic growth."
        image="/images/campus/ecole-globale-campus-facilities.webp"
        imageAlt="Modern academic and sports facilities at Ecole Globale"
        breadcrumbs={[
          { name: 'Campus', path: '/campus' },
          { name: 'Facilities', path: '/campus/facilities' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Comprehensive Directory"
            title="Academic, Residential, Sporting & Creative Spaces"
          />

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((fac) => (
              <article
                key={fac.id}
                className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white"
              >
                <div className="relative aspect-[16/10] bg-ivory">
                  <Image
                    src={fac.image}
                    alt={fac.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {fac.category}
                  </span>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">{fac.name}</h3>
                  <p className="mt-2 text-sm font-medium text-charcoal">{fac.summary}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{fac.details}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
