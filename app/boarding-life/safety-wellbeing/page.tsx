import Image from 'next/image';
import { Camera, Lock, ShieldAlert, UserCheck } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Safety & Wellbeing Protocols | Ecole Globale Girls’ Boarding School',
  description:
    'Learn how Ecole Globale protects student safety: 8-foot perimeter fencing, 24/7 CCTV, Clock Tower visitor policy, female-only hostel supervision, and counselling.',
  path: '/boarding-life/safety-wellbeing',
  image: '/images/boarding/ecole-globale-safety-wellbeing.webp',
});

const PROTOCOLS = [
  {
    icon: Lock,
    title: 'Regulated Perimeter & Clock Tower Policy',
    detail:
      'Enclosed by an 8-foot boundary wall with concertina fencing and guarded 24/7 by trained male and female personnel. All visitors verify ID, and visitors—including parents—are received up to the Clock Tower to preserve residential privacy.',
  },
  {
    icon: UserCheck,
    title: 'Female-Only Hostel Supervision',
    detail:
      'No male staff members are permitted inside boarding house premises; essential maintenance takes place strictly during academic hours. Lady guards, Aya Didis, and female pastoral staff conduct day and night patrols.',
  },
  {
    icon: Camera,
    title: 'CCTV Coverage, Fire Exits & Cybersecurity',
    detail:
      'Campus-wide CCTV monitoring, clearly marked fire safety exits, supervised evening labs and excursions (accompanied by medical and security staff), and regular student cybersecurity workshops.',
  },
  {
    icon: ShieldAlert,
    title: 'Emotional & Behavioural Wellbeing',
    detail:
      'Our pastoral team collaborates closely with the school behavioural counsellor and medical staff so every girl feels emotionally secure, heard, and supported throughout her boarding journey.',
  },
];

export default function SafetyWellbeingPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & Peace of Mind"
        title="Safety and Wellbeing"
        subtitle="At Ecole Globale, safety is more than physical infrastructure—it is the confidence of knowing thoughtful protocols and caring mentors protect every girl around the clock."
        image="/images/boarding/ecole-globale-safety-wellbeing.webp"
        imageAlt="Safe and supportive residential environment at Ecole Globale"
        breadcrumbs={[
          { name: 'Boarding Life', path: '/boarding-life' },
          { name: 'Safety & Wellbeing', path: '/boarding-life/safety-wellbeing' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Multi-Layered Safeguards"
            title="Privacy, Physical Security, and Emotional Care"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROTOCOLS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-sm border border-border-warm bg-white p-7"
                >
                  <Icon className="h-6 w-6 text-gold-dark" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-muted sm:text-base">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/boarding/ecole-globale-student-life-community.webp"
                alt="Supervised student life and pastoral support at Ecole Globale"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
              Supervised Off-Campus Excursions &amp; Escorted Travel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-muted">
              Whenever students travel for sports fixtures, educational trips, or mid-term breaks,
              teachers, female staff, security personnel, and medical support accompany the group.
              Escorted arrival and departure logistics are coordinated directly with families.
            </p>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
