import Image from 'next/image';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { LEADERSHIP_TEAM } from '@/data/leadership';

export const metadata = createPageMetadata({
  title: 'School Leadership & Academic Team | Ecole Globale Dehradun',
  description:
    'Meet the Founder & President, Principal, Academic Head, Head of Pastoral Care, and senior educators guiding Ecole Globale International Girls’ School.',
  path: '/about/leadership',
  image: '/images/leadership/puja-pant-feature.webp',
});

export default function LeadershipPage() {
  const executives = LEADERSHIP_TEAM.filter((l) => l.category === 'Executive');
  const departmentHeads = LEADERSHIP_TEAM.filter((l) => l.category === 'Academic & Pastoral');

  return (
    <>
      <PageHero
        eyebrow="Governance & Mentorship"
        title="School Leadership"
        subtitle="Accomplished residential educators united by a shared commitment to academic rigour, pastoral warmth, and empowering young women."
        image="/images/leadership/puja-pant-feature.webp"
        imageAlt="Principal Ms. Puja Pant and campus leadership at Ecole Globale"
        breadcrumbs={[
          { name: 'About Us', path: '/about' },
          { name: 'School Leadership', path: '/about/leadership' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Executive Leadership"
            title="Vision, Governance, and Educational Direction"
          />

          <div className="mt-10 space-y-8">
            {executives.map((leader) => (
              <article
                key={leader.id}
                className="grid gap-8 rounded-sm border border-border-warm bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm bg-ivory">
                    <Image
                      src={leader.image}
                      alt={`${leader.name}, ${leader.role}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {leader.role}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                    {leader.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-muted">{leader.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-border-warm pt-4 text-sm text-charcoal">
                    {leader.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Heads of Department"
            title="Academic, Pastoral, Sports, and Admissions Leaders"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {departmentHeads.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white"
              >
                <div className="relative aspect-square bg-ivory">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 p-5">
                  <h3 className="font-serif text-lg font-semibold text-navy">{leader.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">{leader.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
