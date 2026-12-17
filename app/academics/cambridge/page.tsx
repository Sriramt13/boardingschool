import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ACADEMICS_DATA } from '@/data/academics';

export const metadata = createPageMetadata({
  title: 'Cambridge Schools in Dehradun (IGCSE & A Level) | Ecole Globale',
  description:
    'Explore the Cambridge International Education pathway at Ecole Globale Dehradun: IGCSE in Grades IX–X and AS & A Levels in Grades XI–XII.',
  path: '/academics/cambridge',
});

export default function CambridgeCurriculumPage() {
  return (
    <>
      <PageHero
        eyebrow="Cambridge Assessment International Education"
        title="Cambridge Curriculum (IGCSE & AS/A Level)"
        subtitle="An internationally benchmarked pathway in Grades IX–XII developing independent research, critical thinking, and global university readiness."
        breadcrumbs={[
          { name: 'Academics', path: '/academics' },
          { name: 'Cambridge Curriculum', path: '/academics/cambridge' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Grades IX–X"
              title="Cambridge IGCSE Subject Groups"
              description="Students choose between CBSE and Cambridge International from Grade IX. Assessment takes place in the February/March series with grades reported from A* to G."
            />
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMICS_DATA.cambridge.igcseGroups.map((group) => (
              <div
                key={group.group}
                className="rounded-sm border border-border-warm bg-white p-6"
              >
                <h3 className="font-serif text-lg font-semibold text-navy">{group.group}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-muted">
                  {group.subjects.map((sub) => (
                    <li key={sub}>• {sub}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Grades XI–XII"
            title="Cambridge International AS & A Levels"
            description="AS Levels build breadth in Grade XI while full A Levels deepen subject expertise across Grade XII for competitive university entrance worldwide."
          />

          <ul className="mt-8 space-y-3 rounded-sm border border-border-warm bg-white p-6 text-sm leading-relaxed text-charcoal sm:p-8 sm:text-base">
            {ACADEMICS_DATA.cambridge.aLevelHighlights.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/academics/results"
              className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              View Cambridge Results
            </Link>
            <Link
              href="/admissions/fee-structure"
              className="rounded-sm border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              CIE Curriculum Fee Details
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
