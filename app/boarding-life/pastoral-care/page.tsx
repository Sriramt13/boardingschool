import Image from 'next/image';
import { HeartPulse, Shield, Utensils } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Pastoral Care, Dining Hall & Infirmary | Ecole Globale Dehradun',
  description:
    'In loco parentis pastoral framework at Ecole Globale: Housemistresses, House Mothers, Matrons, 24/7 resident doctor infirmary, and dietician-planned dining.',
  path: '/boarding-life/pastoral-care',
  image: '/images/boarding/ecole-globale-pastoral-care-mentors.webp',
});

export default function PastoralCarePage() {
  return (
    <>
      <PageHero
        eyebrow="In Loco Parentis"
        title="Pastoral Care, Health & Nutrition"
        subtitle="Guided by the belief that no child is left behind, our multi-layered pastoral framework surrounds every girl with care, encouragement, and structure."
        image="/images/boarding/ecole-globale-pastoral-care-mentors.webp"
        imageAlt="Pastoral care mentors supporting students at Ecole Globale"
        breadcrumbs={[
          { name: 'Boarding Life', path: '/boarding-life' },
          { name: 'Pastoral Care', path: '/boarding-life/pastoral-care' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="House Pastoral Team"
            title="Round-the-Clock Mentorship & Parent Partnership"
            description="Led by Ms. Pooja S. Dixit (Head of Pastoral Care), each house operates with a Housemistress, House Mother, Matron, three Sahayikas, House Tutors, and senior student mentors."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <article className="rounded-sm border border-border-warm bg-white p-6">
              <Shield className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                Dedicated House Care
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                Every student&apos;s academic, emotional, and social adjustment is followed closely.
                Whenever deeper psychological guidance is helpful, the School Counsellor and
                Special Educator collaborate directly with the house team and parents.
              </p>
            </article>

            <article className="rounded-sm border border-border-warm bg-white p-6">
              <HeartPulse className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                24/7 Health Care Centre
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                Staffed by a full-time resident doctor and experienced nurses with an isolation
                wing, standby ambulance, individual health records, periodic eye/ENT/dental/skin
                screenings, and association with a super-speciality hospital.
              </p>
            </article>

            <article className="rounded-sm border border-border-warm bg-white p-6">
              <Utensils className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                Central Dining Hall
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                Menus planned in collaboration with a qualified dietician bring Indian, Continental,
                and Chinese dishes together with high hygiene standards and biweekly tuck treats.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-sm border border-border-warm bg-white">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/boarding/ecole-globale-infirmary-care.webp"
                alt="Health Care Centre and Infirmary at Ecole Globale"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif text-xl font-semibold text-navy">
                Supervised Medication &amp; Parent Updates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                All prescribed medicines are securely administered by qualified nursing staff—students
                do not keep medication in dormitories—and parents are consulted at every stage of
                medical care.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-sm border border-border-warm bg-white">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/boarding/ecole-globale-dining-hall.webp"
                alt="Central Dining Hall at Ecole Globale Dehradun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-serif text-xl font-semibold text-navy">
                Community Meals &amp; Nutrition
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Shared meals build community warmth, table etiquette, and balanced daily energy for
                academic focus and compulsory afternoon sport.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
