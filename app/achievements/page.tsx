import Image from 'next/image';
import Link from 'next/link';
import { Award, Medal, Trophy } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Awards & Achievements | Ecole Globale Dehradun',
  description:
    'Verified national rankings, academic awards, and state/national sporting milestones achieved by Ecole Globale International Girls’ School.',
  path: '/achievements',
  image: '/images/sports/ecole-globale-sports-champions.webp',
});

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Honours & Recognition"
        title="Awards and Achievements"
        subtitle="Institutional rankings, board distinctions, and sporting milestones earned by our students and faculty."
        image="/images/sports/ecole-globale-sports-champions.webp"
        imageAlt="Ecole Globale student athletes celebrating sporting achievements"
        breadcrumbs={[{ name: 'Awards & Achievements', path: '/achievements' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Institutional Recognition"
            title="Verified School Accolades"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SCHOOL_INFO.awards.map((award) => (
              <div key={award.title} className="rounded-sm border border-border-warm bg-white p-7">
                <div className="flex items-center justify-between gap-4">
                  <Award className="h-6 w-6 text-gold-dark" aria-hidden="true" />
                  <span className="rounded-sm bg-ivory px-2.5 py-1 text-xs font-semibold text-navy">
                    {award.year}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">{award.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {award.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-border-warm bg-ivory p-7">
              <div className="flex items-center gap-2.5 text-navy">
                <Trophy className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold">Sporting Championships</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                Ecoliers consistently medal at District, State, CBSE North Zone, and National
                tournaments across Swimming, Rifle &amp; Pistol Shooting, Basketball, Squash, Lawn
                Tennis, Badminton, Equestrian, and Martial Arts, alongside international exposure at
                events such as the Dana Cup.
              </p>
              <Link
                href="/sports"
                className="mt-4 inline-block text-sm font-semibold text-navy underline decoration-gold underline-offset-4"
              >
                Explore Sports Programme
              </Link>
            </div>

            <div className="rounded-sm border border-border-warm bg-ivory p-7">
              <div className="flex items-center gap-2.5 text-navy">
                <Medal className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold">Academic &amp; Co-Curricular Laurels</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                With a 100% Class XII CBSE pass rate across 2022–2025, 37.5% A/A* grades at
                Cambridge A-Level 2026, and active delegations at Yale, Harvard, and Oxford MUNs,
                students excel across both scholarly and co-curricular arenas.
              </p>
              <Link
                href="/academics/results"
                className="mt-4 inline-block text-sm font-semibold text-navy underline decoration-gold underline-offset-4"
              >
                View Detailed Results
              </Link>
            </div>
          </div>

          <div className="mt-10 relative aspect-[21/9] overflow-hidden rounded-sm border border-border-warm">
            <Image
              src="/images/academics/alumnae-university-pathways.webp"
              alt="Ecole Globale students celebrating academic and co-curricular milestones"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
