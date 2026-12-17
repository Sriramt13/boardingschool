import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ACADEMICS_DATA } from '@/data/academics';

export const metadata = createPageMetadata({
  title: 'CBSE Boarding School in Dehradun (Grades IV–XII) | Ecole Globale',
  description:
    'Ecole Globale is affiliated to CBSE (Affiliation No. 3530348) offering Science, Commerce, and Humanities streams for girls in Grades IV to XII.',
  path: '/academics/cbse',
});

export default function CbseCurriculumPage() {
  return (
    <>
      <PageHero
        eyebrow={`Affiliation No. ${ACADEMICS_DATA.cbse.affiliationNo} · School Code ${ACADEMICS_DATA.cbse.schoolCode}`}
        title="CBSE Curriculum Programme"
        subtitle="A nationally recognised academic framework across Classes IV to XII blending conceptual rigour, interdisciplinary inquiry, and readiness for Indian and global universities."
        breadcrumbs={[
          { name: 'Academics', path: '/academics' },
          { name: 'CBSE Curriculum', path: '/academics/cbse' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Classes IV to XII"
              title="Conceptual Foundation & Competitive Readiness"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              {ACADEMICS_DATA.cbse.summary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              A dedicated CBSE Coordinator oversees alignment with current CBSE assessment policies,
              competency-based evaluation, and continuous feedback. Students aiming for an
              international pathway may transition to Cambridge IGCSE prior to Grade IX, subject to
              academic guidelines.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ACADEMICS_DATA.cbse.streams.map((stream) => (
              <div
                key={stream.name}
                className="rounded-sm border border-border-warm bg-ivory p-6 sm:p-7"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">{stream.name}</h3>
                <ul className="mt-4 space-y-2 text-sm text-charcoal">
                  {stream.subjects.map((sub) => (
                    <li key={sub} className="border-b border-border-warm/60 pb-2 last:border-0">
                      {sub}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/academics/results"
              className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              View CBSE Results
            </Link>
            <Link
              href="/academics/cambridge"
              className="rounded-sm border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              Compare with Cambridge
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
