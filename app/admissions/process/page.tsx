import Link from 'next/link';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ADMISSIONS_DATA } from '@/data/admissions';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Admission Process & Assessment | Ecole Globale Dehradun',
  description:
    'Step-by-step boarding school admission procedure at Ecole Globale Dehradun: registration, required documents, English/Maths/Science test, and interaction.',
  path: '/admissions/process',
});

export default function AdmissionProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Step-by-Step Guide"
        title="Admission Process"
        subtitle="Admissions are merit-based and open for Grades IV to XII through registration, academic assessment, and family interaction."
        breadcrumbs={[
          { name: 'Admissions', path: '/admissions' },
          { name: 'Admission Process', path: '/admissions/process' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Four Stages"
            title="How Applications Progress from Registration to Enrolment"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_DATA.processSteps.map((step) => (
              <div key={step.step} className="rounded-sm border border-border-warm bg-white p-6">
                <span className="font-serif text-3xl font-semibold text-gold-dark">
                  {step.step}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="rounded-sm border border-border-warm bg-ivory p-7 lg:col-span-6">
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Required Registration Documents
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-charcoal sm:text-base">
                {ADMISSIONS_DATA.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-border-warm bg-white p-7 lg:col-span-6">
              <h3 className="font-serif text-2xl font-semibold text-navy">Important Policies</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-muted">
                <li>
                  • Assessment evaluates proficiency in <strong className="text-navy">English, Mathematics, and Science</strong> alongside overall aptitude and co-curricular interests.
                </li>
                <li>
                  • Registration amount is non-refundable and does not guarantee admission; seats
                  are offered strictly in order of merit.
                </li>
                <li>
                  • Failure to attend the scheduled assessment or interaction without prior approved
                  rescheduling causes registration to lapse.
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={SCHOOL_INFO.officialUrls.registrationPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"
                >
                  <span>Official Registration Portal</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/admissions/fee-structure"
                  className="rounded-sm border border-navy/30 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-ivory"
                >
                  View Fee Structure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
