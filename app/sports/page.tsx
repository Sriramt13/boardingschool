import Image from 'next/image';
import { Trophy } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { SPORTS_DISCIPLINES } from '@/data/facilities';

export const metadata = createPageMetadata({
  title: 'Sports & Physical Education | Ecole Globale Dehradun',
  description:
    'Compulsory daily sports at Ecole Globale: Olympic swimming pool, rifle shooting range, equestrian stables, squash, tennis, basketball, athletics, and yoga.',
  path: '/sports',
  image: '/images/sports/ecole-globale-athletic-excellence.webp',
});

const SPORTS_GALLERY = [
  { src: '/images/sports/ecole-globale-swimming-pool.webp', alt: 'Olympic-size swimming pool at Ecole Globale', label: 'Olympic Swimming Pool' },
  { src: '/images/sports/ecole-globale-shooting-range.webp', alt: 'Rifle and pistol shooting range', label: 'Shooting Range' },
  { src: '/images/sports/ecole-globale-horse-riding.webp', alt: 'Student equestrian horse riding', label: 'Equestrian Arena' },
  { src: '/images/sports/ecole-globale-tennis-courts.webp', alt: 'Lawn tennis courts on campus', label: 'Lawn Tennis' },
  { src: '/images/sports/ecole-globale-basketball.webp', alt: 'Girls basketball game at Ecole Globale', label: 'Basketball' },
  { src: '/images/sports/ecole-globale-squash-badminton.webp', alt: 'Indoor squash and badminton facilities', label: 'Squash & Badminton' },
];

export default function SportsPage() {
  return (
    <>
      <PageHero
        eyebrow="Compulsory Daily Athletics"
        title="Sports and Physical Education"
        subtitle="Sport is a core pillar of the Ecole experience—building discipline, teamwork, resilience, and champions from District to International stages."
        image="/images/sports/ecole-globale-athletic-excellence.webp"
        imageAlt="Athletic excellence at Ecole Globale International Girls School"
        breadcrumbs={[{ name: 'Sports & Physical Education', path: '/sports' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Athletic Infrastructure"
                title="Two Chosen Sports Every Year Under Professional Coaching"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                Mornings begin with structured fitness conditioning for stamina and agility, while
                evenings offer focused technical coaching. Under Sports Department Head Mr. Shiv
                Lal Dogra and specialist coaches, every Ecolier selects two sporting disciplines each
                year across an Olympic-size pool, shooting range, equestrian stables, courts, and
                five expansive playing fields.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                Students regularly win laurels at Inter-House, District, State, CBSE North Zone,
                National, and international events—including the Dana Cup and CBSE National
                championships.
              </p>
            </div>

            <div className="rounded-sm border border-border-warm bg-ivory p-6 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-navy">
                <Trophy className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold">Sporting Disciplines Offered</h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-charcoal sm:grid-cols-2">
                {SPORTS_DISCIPLINES.map((sport) => (
                  <li key={sport}>• {sport}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPORTS_GALLERY.map((item) => (
              <figure
                key={item.label}
                className="overflow-hidden rounded-sm border border-border-warm bg-white"
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 font-serif text-base font-semibold text-navy">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
