import Image from 'next/image';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ACADEMICS_DATA } from '@/data/academics';
import { TESTIMONIALS } from '@/data/testimonials';

export const metadata = createPageMetadata({
  title: 'Alumni (Ecoliers) & University Placements | Ecole Globale',
  description:
    'Explore where Ecole Globale alumnae study and lead—from LSE, NYU, Melbourne, and Toronto to Delhi University, JNU, and NIFT—plus verified graduate voices.',
  path: '/alumni',
  image: '/images/academics/alumnae-academic-success.webp',
});

export default function AlumniPage() {
  return (
    <>
      <PageHero
        eyebrow="The Ecolier Sisterhood"
        title="Alumnae & University Pathways"
        subtitle="Graduates carrying the curiosity, poise, and resilience nurtured at Ecole Globale into leading universities and diverse careers worldwide."
        image="/images/academics/alumnae-academic-success.webp"
        imageAlt="Ecole Globale alumnae and graduating scholars"
        breadcrumbs={[{ name: 'Alumni', path: '/alumni' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Higher Education"
            title="Reported Graduate University Destinations"
            description="Supported by our Career Counselling Cell, Ecoliers have matriculated into respected Indian and international universities across medicine, law, economics, architecture, engineering, aviation, and design. (Universities listed reflect reported alumnae placements and are not implied as official institutional partners.)"
          />

          <div className="mt-8 flex flex-wrap gap-2.5">
            {ACADEMICS_DATA.universities.map((uni) => (
              <span
                key={uni}
                className="rounded-sm border border-border-warm bg-ivory px-3.5 py-2 text-xs font-semibold text-navy sm:text-sm"
              >
                {uni}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Community Voices"
            title="Alumnae, Parent & Faculty Reflections"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-border-warm bg-white p-6"
              >
                <blockquote className="text-sm leading-relaxed text-slate-muted">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border-warm pt-4">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border-warm">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-navy">{item.name}</p>
                    <p className="text-xs text-slate-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
