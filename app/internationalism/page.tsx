import Image from 'next/image';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Internationalism & Global Exposure | Ecole Globale Dehradun',
  description:
    'How Ecole Globale builds global perspectives: multicultural boarding life, Yale/Harvard/Oxford MUN delegations, visiting GAP teachers, and Cambridge pathways.',
  path: '/internationalism',
  image: '/images/events/yale-mun-delegation.webp',
});

export default function InternationalismPage() {
  return (
    <>
      <PageHero
        eyebrow="Global Citizenship"
        title="Internationalism & Global Exposure"
        subtitle="Walk through a typical week at Ecole Globale and you see internationalism in everyday moments—diverse dormitories, global debates, and cross-cultural curiosity."
        image="/images/events/yale-mun-delegation.webp"
        imageAlt="Ecole Globale student delegation at Yale Model United Nations"
        breadcrumbs={[{ name: 'Global Exposure', path: '/internationalism' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Beyond Borders"
                title="Preparing Globally Minded Young Women"
              />
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-muted sm:text-base">
                <li>
                  <strong className="text-navy">Multicultural Boarding Community:</strong> Students
                  from across India and overseas live and learn together, bringing diverse cultural
                  perspectives into classrooms and dining halls.
                </li>
                <li>
                  <strong className="text-navy">International MUN Conferences:</strong> Student
                  delegations participate at Yale, Harvard, and Oxford Model United Nations alongside
                  domestic conferences like DSMUN.
                </li>
                <li>
                  <strong className="text-navy">Overseas Educational Tours &amp; GAP Teachers:</strong>{' '}
                  Visiting international GAP teachers and structured educational travel expose
                  students to varied global pedagogies.
                </li>
                <li>
                  <strong className="text-navy">Cambridge &amp; University Pathways:</strong>{' '}
                  Cambridge IGCSE and AS/A Levels pair with personalised global university
                  counselling.
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/academics/cambridge"
                  className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
                >
                  Cambridge Curriculum
                </Link>
                <Link
                  href="/admissions/fee-structure"
                  className="rounded-sm border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
                >
                  International Student Fees
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/events/international-exchange-1.webp"
                  alt="Ecole Globale students on international cultural exchange"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/events/international-exchange-2.webp"
                  alt="Global student learning experience abroad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
