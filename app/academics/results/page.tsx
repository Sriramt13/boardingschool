import Image from 'next/image';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ACADEMICS_DATA } from '@/data/academics';

export const metadata = createPageMetadata({
  title: 'Academic Results (CBSE & Cambridge) | Ecole Globale Dehradun',
  description:
    'Verified CBSE Class X & XII board examination pass percentages, 2026 Class XII toppers, and Cambridge IGCSE & A-Level results at Ecole Globale.',
  path: '/academics/results',
  image: '/images/academics/ecole-globale-convocation.webp',
});

export default function AcademicResultsPage() {
  const { cbseHistory, cbse2026Highlights, cie2026Highlights, disclosureNote } =
    ACADEMICS_DATA.results;

  return (
    <>
      <PageHero
        eyebrow="Verified Examination Outcomes"
        title="Academic Results"
        subtitle={disclosureNote}
        image="/images/academics/ecole-globale-convocation.webp"
        imageAlt="Graduating students celebrating board results at Ecole Globale"
        breadcrumbs={[
          { name: 'Academics', path: '/academics' },
          { name: 'Academic Results', path: '/academics/results' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Class XII CBSE Highlights"
            title="2026 CBSE Senior Secondary Results"
          />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="font-serif text-3xl font-semibold text-navy">
                {cbse2026Highlights.schoolAverage}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Overall Class XII Average
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="font-serif text-3xl font-semibold text-navy">
                {cbse2026Highlights.appeared}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Students Appeared
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="font-serif text-3xl font-semibold text-navy">
                {cbse2026Highlights.centums}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Perfect 100s (Centums)
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="font-serif text-3xl font-semibold text-navy">
                {cbse2026Highlights.ninetyPlusCount}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Students Scoring 90%+
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cbse2026Highlights.toppers.map((topper) => (
              <div
                key={topper.name}
                className="rounded-sm border border-border-warm bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {topper.rank}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">{topper.name}</h3>
                <p className="mt-2 font-serif text-2xl font-semibold text-navy">{topper.average}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 overflow-x-auto rounded-sm border border-border-warm">
            <table className="w-full min-w-[480px] text-left text-sm">
              <caption className="bg-ivory px-6 py-4 text-left font-serif text-lg font-semibold text-navy">
                Mandatory Public Disclosure — Three-Year CBSE Pass Record
              </caption>
              <thead className="border-y border-border-warm bg-white text-xs uppercase tracking-wider text-slate-muted">
                <tr>
                  <th className="px-6 py-3.5">Academic Year</th>
                  <th className="px-6 py-3.5">Class X Pass %</th>
                  <th className="px-6 py-3.5">Class XII Pass %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-warm bg-white">
                {cbseHistory.map((row) => (
                  <tr key={row.year}>
                    <td className="px-6 py-4 font-semibold text-navy">{row.year}</td>
                    <td className="px-6 py-4 text-charcoal">{row.classX}</td>
                    <td className="px-6 py-4 font-semibold text-navy">{row.classXII}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Cambridge International (CAIE)"
            title="IGCSE & A-Level Examination Series"
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-border-warm bg-white p-7">
              <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-sm">
                <Image
                  src="/images/academics/cambridge-a-level-results.webp"
                  alt="Cambridge A Level results celebration at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Cambridge International A Levels
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                {cie2026Highlights.aLevelTopBand}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                {cie2026Highlights.aLevelSpotlight}
              </p>
            </div>

            <div className="rounded-sm border border-border-warm bg-white p-7">
              <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-sm bg-ivory">
                <Image
                  src="/images/academics/cambridge-igcse-results.webp"
                  alt="Cambridge IGCSE results announcement at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-navy">Cambridge IGCSE</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                {cie2026Highlights.igcseTopBand}
              </p>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
