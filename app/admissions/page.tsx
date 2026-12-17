import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ADMISSIONS_DATA } from '@/data/admissions';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Admissions Overview (Grades IV–XII) | Ecole Globale Dehradun',
  description:
    'Admissions overview for Ecole Globale International Girls’ School, Dehradun: eligibility for Grades IV–XII, assessment dates, fee structure, and official portal.',
  path: '/admissions',
});

export default function AdmissionsOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow={`Session ${ADMISSIONS_DATA.session}`}
        title="Admissions Overview"
        subtitle="Welcoming prospective Ecoliers from across India and overseas into Grades IV through XII for a transformative residential education."
        breadcrumbs={[{ name: 'Admissions', path: '/admissions' }]}
        ctaLabel="Start Admission Enquiry"
        ctaHref="/admissions/enquiry"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Eligibility
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {ADMISSIONS_DATA.eligibleGrades}
              </h2>
              <p className="mt-2 text-sm text-slate-muted">
                Open to Indian nationals, NRI families, and international students subject to seat
                availability and merit assessment.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Academic Session
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {ADMISSIONS_DATA.sessionStart}
              </h2>
              <p className="mt-2 text-sm text-slate-muted">
                Term 1 runs April–September and Term 2 runs October–March across both CBSE and
                Cambridge tracks.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                Admissions Desk
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {SCHOOL_INFO.contact.phone}
              </h2>
              <p className="mt-2 text-sm text-slate-muted">
                Led by Ms. Nidhi Singh (Head of Admissions) for campus tours and assessment
                scheduling.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow="Admissions Navigation"
              title="Everything Families Need to Plan Enrolment"
            />
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <Link
                href="/admissions/process"
                className="rounded-sm border border-border-warm bg-white p-6 transition-colors hover:border-gold"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">Admission Process</h3>
                <p className="mt-2 text-sm text-slate-muted">
                  Required documents, English/Maths/Science assessment details, and panel
                  interaction.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                  <span>View Steps</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/admissions/fee-structure"
                className="rounded-sm border border-border-warm bg-white p-6 transition-colors hover:border-gold"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Fee Structure {ADMISSIONS_DATA.session}
                </h3>
                <p className="mt-2 text-sm text-slate-muted">
                  Transparent India/SAARC (INR) and International (USD) schedules including Imprest
                  and CIE details.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                  <span>View Fee Schedule</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/admissions/enquiry"
                className="rounded-sm border border-border-warm bg-white p-6 transition-colors hover:border-gold"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Admission Enquiry &amp; Campus Visit
                </h3>
                <p className="mt-2 text-sm text-slate-muted">
                  Interactive enquiry demonstration form and direct verified links to the official
                  registration portal.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark">
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-10 rounded-sm border border-gold/40 bg-ivory p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-navy">
                Official Online Registration Portal
              </h3>
              <p className="mt-1 text-sm text-slate-muted">
                Real admission applications and registration fee payments are processed exclusively on
                Ecole Globale&apos;s official website.
              </p>
            </div>
            <a
              href={SCHOOL_INFO.officialUrls.admissions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft sm:mt-0"
            >
              <span>Visit Official Admissions</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
