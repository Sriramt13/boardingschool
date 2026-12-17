import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { ACADEMICS_DATA } from '@/data/academics';

export const metadata = createPageMetadata({
  title: 'Academic Overview — CBSE & Cambridge | Ecole Globale Dehradun',
  description:
    'Explore academic excellence at Ecole Globale: smart classrooms, inquiry-based pedagogy, Winter Study Camp, Career Counselling Cell, CBSE & Cambridge pathways.',
  path: '/academics',
  image: '/images/academics/girls-boarding-school-classroom.webp',
});

export default function AcademicsOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Grades IV to XII"
        title="Academic Overview"
        subtitle={ACADEMICS_DATA.overview.description}
        image="/images/academics/girls-boarding-school-classroom.webp"
        imageAlt="Interactive academic classroom at Ecole Globale Dehradun"
        breadcrumbs={[{ name: 'Academics', path: '/academics' }]}
        ctaLabel="View Examination Results"
        ctaHref="/academics/results"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Teaching Methodology"
            title="Pedagogy Built Around Curiosity and Personalised Support"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {ACADEMICS_DATA.overview.methodology.map((item) => (
              <div key={item.title} className="rounded-sm border border-border-warm bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dual Curricula"
            title="Choose Between CBSE and Cambridge International"
            description="Students start on the CBSE foundation in Grades IV–VIII and may continue in CBSE or opt for Cambridge IGCSE in Grade IX and AS/A Levels in Grades XI–XII."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-border-warm bg-white p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                National Curriculum · Grades IV–XII
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                CBSE Programme
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {ACADEMICS_DATA.cbse.summary}
              </p>
              <Link
                href="/academics/cbse"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                <span>Explore CBSE Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-sm border border-border-warm bg-white p-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                International Curriculum · Grades IX–XII
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Cambridge International (IGCSE &amp; A Level)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                {ACADEMICS_DATA.cambridge.summary}
              </p>
              <Link
                href="/academics/cambridge"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                <span>Explore Cambridge Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/academics/ecole-globale-convocation.webp"
                alt="Ecole Globale convocation and university readiness celebration"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Career Counselling Cell"
              title="Structured University Preparation from Grade IX"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Led by our dedicated Career Counsellor, the Cell supports students with subject
              selection, aptitude mapping, portfolio building, Statements of Purpose (SOPs), Letters
              of Recommendation, and campus university fairs connecting girls directly with
              admissions representatives from Indian and overseas universities.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/academics/results"
                className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                Board &amp; CIE Results
              </Link>
              <Link
                href="/alumni"
                className="rounded-sm border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
              >
                University Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
