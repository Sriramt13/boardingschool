import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ADMISSIONS_DATA } from '@/data/admissions';

export const metadata = createPageMetadata({
  title: 'Fee Structure 2027–28 | Ecole Globale Girls’ Boarding School',
  description:
    'Official 2027–28 fee structure for Ecole Globale Dehradun covering India & SAARC (INR) and International (USD) boarding, tuition, Imprest, and IGCSE fees.',
  path: '/admissions/fee-structure',
});

export default function FeeStructurePage() {
  const { feesIndiaSaarc, feesInternational, session } = ADMISSIONS_DATA;

  return (
    <>
      <PageHero
        eyebrow={`Academic Session ${session}`}
        title="Fee Information"
        subtitle="Transparent fee schedules for India & SAARC families and International applicants, as published by Ecole Globale."
        breadcrumbs={[
          { name: 'Admissions', path: '/admissions' },
          { name: 'Fee Structure', path: '/admissions/fee-structure' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="India & SAARC Families"
            title={`Fee Structure ${session} (${feesIndiaSaarc.currency})`}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="overflow-x-auto rounded-sm border border-border-warm lg:col-span-5">
              <table className="w-full text-left text-sm">
                <caption className="bg-ivory px-5 py-3.5 text-left font-serif text-lg font-semibold text-navy">
                  One-Time Fees (At Admission)
                </caption>
                <tbody className="divide-y divide-border-warm bg-white">
                  {feesIndiaSaarc.oneTime.map((item) => (
                    <tr key={item.label}>
                      <td className="px-5 py-3.5 text-charcoal">{item.label}</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-navy">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-sm border border-border-warm lg:col-span-7">
              <table className="w-full min-w-[460px] text-left text-sm">
                <caption className="bg-ivory px-5 py-3.5 text-left font-serif text-lg font-semibold text-navy">
                  Bi-Annual Term Payment Plan
                </caption>
                <thead className="border-y border-border-warm bg-white text-xs uppercase tracking-wider text-slate-muted">
                  <tr>
                    <th className="px-5 py-3">Term</th>
                    <th className="px-5 py-3">School Fee</th>
                    <th className="px-5 py-3">Boarding Fee</th>
                    <th className="px-5 py-3">Imprest A/C</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-warm bg-white">
                  {feesIndiaSaarc.terms.map((t) => (
                    <tr key={t.term}>
                      <td className="px-5 py-3.5 font-semibold text-navy">{t.term}</td>
                      <td className="px-5 py-3.5 text-charcoal">{t.schoolFee}</td>
                      <td className="px-5 py-3.5 text-charcoal">{t.boardingFee}</td>
                      <td className="px-5 py-3.5 text-charcoal">{t.imprest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 rounded-sm border border-gold/40 bg-ivory p-5 text-sm text-charcoal">
            <p className="font-semibold text-navy">{feesIndiaSaarc.cambridgeAddon}</p>
            <p className="mt-2 leading-relaxed text-slate-muted">{feesIndiaSaarc.imprestNote}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Overseas Applicants"
            title={`International Fee Schedule (${feesInternational.currency})`}
          />

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="overflow-x-auto rounded-sm border border-border-warm bg-white">
              <table className="w-full text-left text-sm">
                <caption className="bg-white px-5 py-3.5 text-left font-serif text-lg font-semibold text-navy border-b border-border-warm">
                  One-Time Fees (USD)
                </caption>
                <tbody className="divide-y divide-border-warm">
                  {feesInternational.oneTime.map((item) => (
                    <tr key={item.label}>
                      <td className="px-5 py-3.5 text-charcoal">{item.label}</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-navy">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-sm border border-border-warm bg-white">
              <table className="w-full text-left text-sm">
                <caption className="bg-white px-5 py-3.5 text-left font-serif text-lg font-semibold text-navy border-b border-border-warm">
                  Annual Payment Plan (USD)
                </caption>
                <tbody className="divide-y divide-border-warm">
                  {feesInternational.annual.map((item) => (
                    <tr key={item.label}>
                      <td className="px-5 py-3.5 text-charcoal">{item.label}</td>
                      <td className="px-5 py-3.5 text-right font-semibold text-navy">
                        {item.amount}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="px-5 py-3.5 font-medium text-navy">Cambridge IGCSE Fee</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-navy">USD 1,720</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/admissions/enquiry"
              className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Request Fee Guidance
            </Link>
            <Link
              href="/admissions/process"
              className="rounded-sm border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              View Admission Process
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
