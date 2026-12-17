import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Boarding Life & Residential Experience | Ecole Globale Dehradun',
  description:
    'Discover daily residential life across six boarding houses at Ecole Globale Dehradun: structured prep, nutritious dining, pastoral care, and friendships.',
  path: '/boarding-life',
  image: '/images/boarding/ecole-globale-residential-living.webp',
});

const DAILY_RHYTHM = [
  { time: 'Early Morning', activity: 'Morning PT, fitness conditioning & invigorating start to the day' },
  { time: 'Morning – Afternoon', activity: 'Interactive academic lessons, laboratory practicals & balanced meals' },
  { time: 'Afternoon', activity: 'Rest period followed by specialised coaching in chosen sports' },
  { time: 'Evening', activity: 'Faculty-supervised prep hours in the academic block & hobbies/clubs' },
  { time: 'Night', activity: 'Dinner, pastoral check-ins, house reflections & scheduled family calls' },
];

export default function BoardingLifePage() {
  return (
    <>
      <PageHero
        eyebrow="100% Residential Community"
        title="Boarding Life at Ecole Globale"
        subtitle="Six age-grouped boarding houses where independence, empathy, discipline, and lifelong sisterhood grow together."
        image="/images/boarding/ecole-globale-residential-living.webp"
        imageAlt="Students thriving in residential boarding life at Ecole Globale"
        breadcrumbs={[{ name: 'Boarding Life', path: '/boarding-life' }]}
        ctaLabel="Explore Pastoral Care"
        ctaHref="/boarding-life/pastoral-care"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Six Boarding Houses"
              title="Thoughtfully Structured by Age Group"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Each of Ecole Globale&apos;s six boarding houses accommodates approximately 65 students
              in spacious four-sharing rooms that balance companionship with personal space. One
              dedicated junior house nurtures younger students in Grades IV–VII, while five senior
              houses guide students from Grades VIII–XII.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              Amenities include laundry and ironing services, video-calling and telephone access
              for regular family contact, first-aid essentials, and round-the-clock care from
              resident female pastoral staff.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/boarding-life/pastoral-care"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
              >
                <span>Pastoral Care &amp; Infirmary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/boarding-life/safety-wellbeing"
                className="rounded-sm border border-navy/30 px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
              >
                Safety &amp; Wellbeing
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/boarding/ecole-globale-boarding-house.webp"
                alt="Boarding house community and mentoring at Ecole Globale"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/boarding/ecole-globale-dining-hall.webp"
                alt="Central Dining Hall at Ecole Globale"
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm sm:col-span-2">
              <Image
                src="/images/boarding/ecole-globale-student-life-morning.webp"
                alt="Morning life and student routines at Ecole Globale Dehradun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Daily Rhythm"
            title="Balance Between Study, Fitness, Creativity, and Rest"
          />
          <div className="mt-8 divide-y divide-border-warm rounded-sm border border-border-warm bg-white">
            {DAILY_RHYTHM.map((slot) => (
              <div
                key={slot.time}
                className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:gap-8"
              >
                <span className="w-44 shrink-0 font-serif text-base font-semibold text-navy">
                  {slot.time}
                </span>
                <span className="text-sm text-slate-muted sm:text-base">{slot.activity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
