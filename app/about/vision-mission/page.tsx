import Link from 'next/link';
import { Compass, Eye, Heart, Sparkles } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export const metadata = createPageMetadata({
  title: 'Vision & Mission | Ecole Globale International Girls’ School',
  description:
    'Discover the vision, mission, and educational philosophy of Ecole Globale Dehradun—empowering girls intellectually, creatively, and physically.',
  path: '/about/vision-mission',
});

const CORE_VALUES = [
  {
    icon: Eye,
    title: 'Intellectual Curiosity & Rigour',
    description:
      'Innovative classroom technology and inquiry-driven pedagogy empower girls to think beyond memorisation inside and outside the classroom.',
  },
  {
    icon: Heart,
    title: 'Emotional Quotient (EQ) & Empathy',
    description:
      'In an era shaped by technology and AI, Ecole Globale nurtures human empathy, conscience, grace, and equanimity alongside academic IQ.',
  },
  {
    icon: Sparkles,
    title: 'Creative Expression',
    description:
      'Equal emphasis on performing arts, fine arts, debating, and MUN conferences encourages original, out-of-the-box thinking.',
  },
  {
    icon: Compass,
    title: 'Physical Vitality & Resilience',
    description:
      'Compulsory daily sports and healthy residential habits help students recognise physical wellbeing as a lifelong foundation.',
  },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Philosophy & Purpose"
        title="Vision and Mission"
        subtitle="Empowering girls to discover their intellectual, creative, and physical potential to embrace the 21st century with confidence, grace, and integrity."
        breadcrumbs={[
          { name: 'About Us', path: '/about' },
          { name: 'Vision & Mission', path: '/about/vision-mission' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-gold/50 bg-navy p-8 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Our Vision
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                Discovering Potential for the 21st Century
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                &ldquo;To empower girls to discover their intellectual, creative and physical
                potential to embrace the 21st century.&rdquo;
              </p>
            </div>

            <div className="rounded-sm border border-border-warm bg-ivory p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Our Mission
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-navy">
                Inclusive, Tech-Enabled, Holistic Growth
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                To create a supportive learning environment that develops skills and hones the
                innate talents of every student through innovative technology, inclusive pedagogy,
                sporting discipline, debate, community service, and the performing arts—shaping
                conscientious young women with high emotional quotient (EQ) and intellectual
                confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Four Pillars of the Ecole Way"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="rounded-sm border border-border-warm bg-white p-6">
                  <Icon className="h-6 w-6 text-gold-dark" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/academics"
              className="rounded-sm bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Explore Academic Programmes
            </Link>
            <Link
              href="/boarding-life/pastoral-care"
              className="rounded-sm border border-navy/30 bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-ivory"
            >
              Explore Pastoral Care
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
