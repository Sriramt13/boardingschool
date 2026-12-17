import Image from 'next/image';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { CLUBS_LIST } from '@/data/facilities';

export const metadata = createPageMetadata({
  title: 'Student Life, Clubs & Finishing School | Ecole Globale Dehradun',
  description:
    'Discover vibrant student life at Ecole Globale: 15+ co-curricular clubs, Performing Arts, Founder’s Day showcases, community service, and Finishing School.',
  path: '/student-life',
  image: '/images/events/dining-etiquette-finishing-school.webp',
});

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Life at Ecole"
        title="Student Life, Clubs & Finishing School"
        subtitle="Where creativity, social responsibility, cultural traditions, and international etiquette come together beyond the textbook."
        image="/images/events/dining-etiquette-finishing-school.webp"
        imageAlt="Students participating in Finishing School and student life activities"
        breadcrumbs={[{ name: 'Student Life', path: '/student-life' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Activities & Hobbies"
                title="15+ Clubs Showcased Through Inter-House & Founder's Day Events"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                Every academic year opens with a club orientation helping girls choose pursuits
                aligned with their curiosity—from Model United Nations and Entrepreneurship to
                Pottery, Culinary Arts, Music, and Community Outreach.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                Through our unique Finishing School led by Ms. Sohni Juneja, students also master
                communication, public speaking, business and dining etiquette, and authentic
                personal poise.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-ivory p-6 lg:col-span-5">
              <h3 className="font-serif text-xl font-semibold text-navy">
                Clubs &amp; Co-Curricular Societies
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-charcoal sm:grid-cols-2">
                {CLUBS_LIST.map((club) => (
                  <li key={club}>• {club}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="overflow-hidden rounded-sm border border-border-warm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/events/student-clubs-debate.webp"
                  alt="Debate and public speaking club at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-4 font-serif text-base font-semibold text-navy">Debate &amp; Literary</p>
            </div>
            <div className="overflow-hidden rounded-sm border border-border-warm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/events/student-clubs-music.webp"
                  alt="Music club and performing arts at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-4 font-serif text-base font-semibold text-navy">Music &amp; Choir</p>
            </div>
            <div className="overflow-hidden rounded-sm border border-border-warm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/events/student-clubs-pottery.webp"
                  alt="Pottery and fine arts studio at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-4 font-serif text-base font-semibold text-navy">Pottery &amp; Fine Arts</p>
            </div>
            <div className="overflow-hidden rounded-sm border border-border-warm">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/events/student-clubs-photography.webp"
                  alt="Photography and multimedia club at Ecole Globale"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-4 font-serif text-base font-semibold text-navy">Photography &amp; Media</p>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
