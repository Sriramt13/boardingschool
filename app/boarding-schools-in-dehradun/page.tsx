import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { getFaqJsonLd } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { FAQS } from '@/data/faqs';

export const metadata = createPageMetadata({
  title: 'Boarding Schools in Dehradun — Complete Parent Guide | Ecole Globale',
  description:
    'Comprehensive parent resource on boarding schools in Dehradun: why Dehradun leads residential schooling, how to compare curricula, safety, pastoral care, and admissions.',
  path: '/boarding-schools-in-dehradun',
  keywords: [
    'Boarding Schools in Dehradun',
    'Girls boarding schools in Dehradun',
    'Best residential schools in Dehradun',
    'CBSE and Cambridge boarding schools Dehradun',
  ],
});

const EVALUATION_FACTORS = [
  {
    title: 'Academic Pathways & Board Alignment',
    text: 'Check whether the school supports CBSE for Indian competitive pathways, Cambridge International (IGCSE & AS/A Levels) for global universities, or both—alongside evening academic prep and career counselling.',
  },
  {
    title: 'Pastoral Care & Adult-to-Student Support',
    text: 'Inspect who lives inside the boarding houses. A layered female pastoral structure—Housemistress, House Mother, Matron, and Sahayikas—ensures children in Grades IV–XII receive continuous emotional guidance.',
  },
  {
    title: 'Campus Security & Medical Readiness',
    text: 'Look for perimeter fencing, 24/7 CCTV, strict visitor registration, gender-appropriate hostel access policies, a full-time resident doctor on campus, and hospital tie-ups.',
  },
  {
    title: 'Sports Infrastructure & Daily Physical Routine',
    text: 'Residential schooling thrives when sport is part of daily life. Evaluate whether swimming, shooting, tennis, squash, equestrian, and team fields have dedicated coaches.',
  },
];

const RESOURCE_FAQS = FAQS.filter((f) =>
  ['faq-1', 'faq-2', 'faq-4', 'faq-8', 'faq-9'].includes(f.id)
);

export default function BoardingSchoolsInDehradunPage() {
  return (
    <>
      <JsonLd data={getFaqJsonLd(RESOURCE_FAQS)} />

      <PageHero
        eyebrow="Parent Resource Guide"
        title="Boarding Schools in Dehradun: A Complete Guide for Parents"
        subtitle="Why the Doon Valley is celebrated as India’s residential education capital—and what families should evaluate when choosing an all-girls boarding school."
        image="/images/campus/ecole-globale-inner-campus.webp"
        imageAlt="Serene Doon Valley boarding school campus at Ecole Globale Dehradun"
        breadcrumbs={[
          { name: 'Boarding Schools in Dehradun', path: '/boarding-schools-in-dehradun' },
        ]}
        ctaLabel="Explore Ecole Globale"
        ctaHref="/about"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow="The School Capital of India"
              title="Why Dehradun Is Known for Boarding Education"
            />
            <p className="text-base leading-relaxed text-slate-muted">
              Framed by the Shivalik Hills and the Himalayan foothills, Dehradun has earned its
              reputation as India&apos;s boarding school capital over more than a century. The
              valley offers clean air, mild seasonal rhythms, expansive campuses impossible in dense
              metropolitan cities, and an ecosystem of educators deeply experienced in residential
              pastoral care.
            </p>
            <p className="text-base leading-relaxed text-slate-muted">
              For families considering a girls&apos; residential school, Dehradun combines heritage
              educational standards with modern international campuses. Students arrive from across
              India and overseas, forming lifelong cross-cultural friendships in a structured,
              distraction-free environment.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-border-warm bg-ivory p-6">
              <h2 className="font-serif text-xl font-semibold text-navy">
                Benefits of Girls&apos; Residential Education
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Every leadership, debate, and athletic captaincy role is led by girls</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Structured routines build self-discipline, time management, and independence</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Balanced focus on STEM, humanities, sports, and performing arts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Deep peer bonds and empathetic mentorship from resident women educators</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Evaluation Checklist"
            title="How to Choose the Right Boarding School in Dehradun"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EVALUATION_FACTORS.map((item) => (
              <div key={item.title} className="rounded-sm border border-border-warm bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-sm border border-gold/40 bg-navy p-8 text-white lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Ecole Globale International Girls&apos; School
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                How Ecole Globale Meets These Benchmarks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Established in 2012 on 40 acres near Sahaspur, Dehradun, Ecole Globale offers dual
                CBSE and Cambridge International (IGCSE &amp; AS/A Level) pathways for Grades
                IV–XII, six age-grouped boarding houses, 24/7 medical and security care, and an
                Olympic-size pool, shooting range, and equestrian stables.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/academics"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep hover:bg-gold-light"
                >
                  <span>Curriculum Options</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/boarding-life/safety-wellbeing"
                  className="rounded-sm border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Safety &amp; Pastoral Care
                </Link>
                <Link
                  href="/admissions/process"
                  className="rounded-sm border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Admission Process
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/20">
                <Image
                  src="/images/campus/ecole-globale-campus-architecture.webp"
                  alt="Ecole Globale 40-acre girls boarding campus in Dehradun"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Parent FAQs"
            title="Common Questions About Dehradun Boarding Schools"
          />
          <div className="mt-10">
            <FaqAccordion items={RESOURCE_FAQS} />
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
