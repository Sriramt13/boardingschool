import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { getFaqJsonLd } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { AdmissionsCtaSection, HeroActionButtons } from '@/components/home/AdmissionsCtaSection';
import { SCHOOL_INFO } from '@/data/school';
import { ACADEMICS_DATA } from '@/data/academics';
import { LEADERSHIP_TEAM } from '@/data/leadership';
import { TESTIMONIALS } from '@/data/testimonials';
import { BLOG_ARTICLES } from '@/data/blog';
import { FAQS } from '@/data/faqs';

export const metadata = createPageMetadata({
  title: 'Girls Boarding Schools in Dehradun | Ecole Globale',
  description:
    "Explore Ecole Globale, an international girls' boarding school in Dehradun offering CBSE and Cambridge education, residential facilities and holistic development.",
  path: '/',
  keywords: [
    'Boarding Schools in Dehradun',
    'Girls boarding school in Dehradun',
    'International boarding school in Dehradun',
    'CBSE boarding schools in Dehradun',
    'Cambridge schools in Dehradun',
    'Ecole Globale International Girls School',
  ],
});

const WHY_PILLARS = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    description:
      'Dual CBSE and Cambridge International (IGCSE & AS/A Level) pathways with 100% Class XII CBSE pass track record and focused Winter Study Camps.',
  },
  {
    icon: Globe2,
    title: 'International Education',
    description:
      'Multicultural residential community, Yale, Harvard & Oxford MUN delegations, visiting GAP teachers, and overseas educational tours.',
  },
  {
    icon: Sparkles,
    title: 'Leadership Development',
    description:
      'House captaincies, student council governance, Debate Society, and an exclusive Finishing School programme in international protocol.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Residential Environment',
    description:
      'Eight-foot reinforced perimeter, 24/7 CCTV, trained female guards, restricted visitor access up to the Clock Tower, and female-only hostel supervision.',
  },
  {
    icon: Trophy,
    title: 'Sports & Extracurriculars',
    description:
      'Compulsory daily sports across an Olympic-size pool, shooting range, equestrian stables, squash, tennis, and 15+ creative clubs.',
  },
  {
    icon: HeartHandshake,
    title: 'Individual Mentorship',
    description:
      'Dedicated Housemistresses, House Mothers, evening faculty prep support, Special Educator, and Career Counselling Cell guidance.',
  },
];

const CAMPUS_SHOWCASE = [
  {
    title: 'Smart Classrooms',
    subtitle: 'Interactive, Wi-Fi-enabled academic blocks',
    image: '/images/academics/girls-boarding-school-classroom.webp',
    alt: 'Students engaged in an interactive smart classroom at Ecole Globale',
    href: '/campus/facilities',
  },
  {
    title: 'Science & IT Laboratories',
    subtitle: 'CBSE & Cambridge practical labs',
    image: '/images/campus/ecole-globale-campus-facilities.webp',
    alt: 'Academic block housing science and innovation laboratories at Ecole Globale',
    href: '/campus/facilities',
  },
  {
    title: 'School Library',
    subtitle: 'Research collections & quiet reading halls',
    image: '/images/academics/ecole-globale-convocation.webp',
    alt: 'Students engaged in academic study and recognition at Ecole Globale',
    href: '/academics',
  },
  {
    title: 'Six Boarding Houses',
    subtitle: 'Age-grouped homes with four-sharing rooms',
    image: '/images/boarding/ecole-globale-boarding-house.webp',
    alt: 'Boarding house community and pastoral mentors at Ecole Globale',
    href: '/boarding-life',
  },
  {
    title: 'Olympic Swimming Pool',
    subtitle: 'All-weather competition pool & coaching',
    image: '/images/sports/ecole-globale-swimming-pool.webp',
    alt: 'Olympic-size swimming pool at Ecole Globale Dehradun',
    href: '/sports',
  },
  {
    title: 'Sports & Shooting Range',
    subtitle: 'Squash, tennis, basketball & rifle range',
    image: '/images/sports/ecole-globale-shooting-range.webp',
    alt: 'Students practising precision shooting at the Ecole Globale range',
    href: '/sports',
  },
  {
    title: 'Equestrian Stables',
    subtitle: 'Trained horses & structured riding arena',
    image: '/images/sports/ecole-globale-horse-riding.webp',
    alt: 'Student horse riding in the equestrian arena at Ecole Globale',
    href: '/sports',
  },
  {
    title: 'Performing Arts Spaces',
    subtitle: 'Auditorium, amphitheatre, music & dance',
    image: '/images/events/performing-arts-stage.webp',
    alt: 'Students performing on stage in cultural arts at Ecole Globale',
    href: '/student-life',
  },
];

export default function HomePage() {
  const featuredLeaders = LEADERSHIP_TEAM.slice(0, 4);
  const featuredPosts = BLOG_ARTICLES.slice(0, 3);
  const homeFaqs = FAQS.slice(0, 6);

  return (
    <>
      <JsonLd data={getFaqJsonLd(homeFaqs)} />

      {/* Section 3: Hero */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/campus/ecole-globale-campus-architecture.webp"
            alt="Ecole Globale International Girls' School 40-acre campus architecture and green lawns in Dehradun"
            fill
            priority
            fetchPriority="high"
            quality={65}
            sizes="(max-width: 640px) 320px, 100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/75 to-navy-deep/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-navy-deep/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Dehradun, Uttarakhand · Established {SCHOOL_INFO.established}
            </p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
              Empowering Girls. Inspiring Futures.
            </h1>
            <p className="mt-4 font-serif text-xl text-gold-light sm:text-2xl">
              A Premier International Girls&apos; Boarding School in Dehradun
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Set on a tranquil 40-acre campus in the Doon Valley, Ecole Globale unites academic
              rigour across CBSE and Cambridge International curricula with compassionate
              residential care, global exposure, and compulsory sport for Grades IV to XII.
            </p>
            <HeroActionButtons />
          </div>
        </div>
      </section>

      {/* Section 4: School Highlights */}
      <section aria-label="School highlights" className="border-b border-border-warm bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border-warm sm:grid-cols-3 lg:grid-cols-5">
          {SCHOOL_INFO.highlights.map((item) => (
            <div key={item.label} className="bg-ivory px-4 py-6 text-center sm:px-6">
              <p className="font-serif text-2xl font-semibold text-navy sm:text-3xl">{item.value}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-slate-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Welcome to Ecole Globale */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-border-warm">
              <Image
                src="/images/campus/ecole-globale-inner-campus.webp"
                alt="Tree-lined avenues and landscaped grounds at Ecole Globale Dehradun"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Welcome to Ecole Globale"
              title="A Sanctuary of Learning, Purpose, and Sisterhood in the Doon Valley"
            />
            <p className="mt-5 text-base leading-relaxed text-slate-muted">
              Founded in 2012 under the Asian Educational Charitable Trust, Ecole Globale
              International Girls&apos; School was envisioned as a progressive residential community
              where every girl is encouraged to think independently, explore widely, and lead with
              empathy.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-muted">
              From the iconic Buddha statue beneath the Banyan tree to smart classrooms, Olympic-grade
              sporting arenas, and six warm boarding houses, every corner of our 40-acre estate
              is crafted to help young women—affectionately known as <em>Ecoliers</em>—flourish
              intellectually, emotionally, and physically.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <span>Discover Our School</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/boarding-schools-in-dehradun"
                className="inline-flex items-center gap-2 rounded-sm border border-navy/30 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-ivory"
              >
                <span>Dehradun Boarding Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Why Ecole Globale? */}
      <section className="border-y border-border-warm bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Why Ecole Globale"
                title="Holistic Development Rooted in Academic Rigour and Care"
                description="Ranked #1 in India and Uttarakhand in the EducationWorld India School Rankings (EWISR) 2026–27 Girls Boarding School category, Ecole Globale balances IQ with emotional intelligence (EQ)."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/boarding/ecole-globale-student-life-community.webp"
                  alt="Students learning and collaborating in a supportive girls boarding community"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-sm border border-border-warm bg-white p-6 transition-colors hover:border-gold"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-ivory text-navy">
                    <Icon className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Academic Excellence */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Excellence"
            title="Two Respected Curricula: CBSE & Cambridge International"
            description="Students build a strong foundational base through interactive classrooms, evening faculty-assisted prep, and personalised guidance before choosing their senior pathway."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* CBSE Card */}
            <div className="flex flex-col justify-between rounded-sm border border-border-warm bg-white p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-sm bg-ivory px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    Classes IV – XII
                  </span>
                  <span className="text-xs font-medium text-slate-muted">
                    Affiliation No. {ACADEMICS_DATA.cbse.affiliationNo}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
                  CBSE Curriculum Pathway
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-base">
                  {ACADEMICS_DATA.cbse.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border-warm pt-4 text-sm text-charcoal">
                  <li>• Science, Commerce &amp; Humanities streams in Grades XI–XII</li>
                  <li>• 100% Class XII CBSE pass percentage across 2022–2025</li>
                  <li>• Dedicated CBSE Coordinator &amp; Winter Study Camp preparation</li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href="/academics/cbse"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
                >
                  <span>Explore CBSE Programme</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Cambridge Card */}
            <div className="flex flex-col justify-between rounded-sm border border-border-warm bg-navy p-7 text-white sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-sm bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-light">
                    Grades IX – XII
                  </span>
                  <span className="text-xs text-white/75">CAIE International</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-white">
                  Cambridge International (IGCSE &amp; AS/A Level)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {ACADEMICS_DATA.cambridge.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm text-white/90">
                  <li>• Five IGCSE subject groups spanning Sciences, Languages &amp; Arts</li>
                  <li>• 37.5% A/A* grades achieved in the 2026 A-Level examination series</li>
                  <li>• Recognised globally &amp; by Indian universities via AIU equivalence</li>
                </ul>
              </div>
              <div className="mt-7">
                <Link
                  href="/academics/cambridge"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light underline decoration-gold-light/60 underline-offset-4 hover:text-white"
                >
                  <span>Explore Cambridge Curriculum</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Boarding Life */}
      <section className="border-y border-border-warm bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Boarding Life & Pastoral Care"
                title="A Home Away From Home Built on Trust, Routine, and Warmth"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-muted">
                Following the principle of <em>in loco parentis</em>, six boarding houses—one
                junior house for Grades IV–VII and five senior houses for Grades VIII–XII—nurture
                independence and lifelong camaraderie.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-charcoal">
                <li className="flex items-start gap-2.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>
                    Dedicated pastoral team in each house: Housemistress, House Mother, Matron, and
                    three Sahayikas
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>
                    24/7 Health Care Centre with a full-time resident doctor, nurses, and standby
                    ambulance
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <HeartHandshake
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>
                    Nutritious dietician-planned Indian, Continental, and Chinese meals in the Central
                    Dining Hall
                  </span>
                </li>
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/boarding-life"
                  className="rounded-sm bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                >
                  Boarding Experience
                </Link>
                <Link
                  href="/boarding-life/pastoral-care"
                  className="rounded-sm border border-navy/30 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
                >
                  Pastoral Care &amp; Infirmary
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/boarding/ecole-globale-residential-living.webp"
                  alt="Residential boarding quarters and supportive community at Ecole Globale"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/boarding/ecole-globale-dining-hall.webp"
                  alt="Students dining together in the Central Dining Hall"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/boarding/ecole-globale-infirmary-care.webp"
                  alt="On-campus infirmary and wellness centre at Ecole Globale"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-warm">
                <Image
                  src="/images/boarding/ecole-globale-safety-wellbeing.webp"
                  alt="Safe and welcoming residential campus environment"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Explore Our Campus */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Explore Our Campus"
              title="40 Acres Designed for Intellectual, Sporting, and Creative Growth"
            />
            <Link
              href="/campus/facilities"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
            >
              <span>View All Facilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_SHOWCASE.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-sm border border-border-warm bg-white transition-colors hover:border-gold"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-muted">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Beyond the Classroom */}
      <section className="border-y border-border-warm bg-navy-deep py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="Beyond the Classroom"
            title="Sports, Creative Arts, Finishing School & Global Exposure"
            description="Every Ecolier selects two sports each year, explores from 15+ clubs and creative studios, and participates in international MUN conferences and exchanges."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Link
              href="/sports"
              className="group overflow-hidden rounded-sm border border-white/15 bg-white/5 transition-colors hover:border-gold-light"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/sports/ecole-globale-athletic-excellence.webp"
                  alt="Athletic excellence and sports coaching at Ecole Globale"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  14+ Sporting Disciplines
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                  Compulsory Sport &amp; Athletics
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Morning fitness conditioning and evening specialised coaching across state,
                  national, and international levels.
                </p>
              </div>
            </Link>

            <Link
              href="/student-life"
              className="group overflow-hidden rounded-sm border border-white/15 bg-white/5 transition-colors hover:border-gold-light"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/events/dining-etiquette-finishing-school.webp"
                  alt="Students participating in the Finishing School etiquette and clubs programme"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  15+ Clubs &amp; Finishing School
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                  Creative Pursuits &amp; Poise
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Music, dance, pottery, debate, photography, culinary arts, and international
                  protocol led by dedicated mentors.
                </p>
              </div>
            </Link>

            <Link
              href="/internationalism"
              className="group overflow-hidden rounded-sm border border-white/15 bg-white/5 transition-colors hover:border-gold-light"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/events/yale-mun-delegation.webp"
                  alt="Ecole Globale student delegation at Yale Model United Nations"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  Yale, Harvard &amp; Oxford MUNs
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-white">
                  Global Perspectives &amp; Exchanges
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Multicultural dormitories, visiting international GAP teachers, and overseas
                  educational expeditions.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 11: Leadership */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="School Leadership"
              title="Experienced Educators Shaping Purposeful Young Women"
              description="Led by Founder & President Mr. Amarjeet Juneja and Principal Ms. Puja Pant alongside senior academic and pastoral leaders."
            />
            <Link
              href="/about/leadership"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
            >
              <span>Meet Full Leadership Team</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredLeaders.map((leader) => (
              <article
                key={leader.id}
                className="overflow-hidden rounded-sm border border-border-warm bg-white"
              >
                <div className="relative aspect-square bg-ivory">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} at Ecole Globale`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-navy">{leader.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {leader.role}
                  </p>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-muted">
                    {leader.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: Achievements and University Placements */}
      <section className="border-y border-border-warm bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recognition & Outcomes"
            title="Verified Accolades, Board Results & University Destinations"
            description="Graduating Ecoliers matriculate into leading Indian and global universities across medicine, engineering, law, economics, design, and liberal arts."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <Award className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                #1 Girls Boarding School
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Ranked #1 in India and #1 in Uttarakhand in the EducationWorld India School
                Rankings (EWISR) 2026–27 under the Girls Boarding School category.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <Compass className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                CBSE &amp; Cambridge Excellence
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Class XII CBSE 2026 school average of 87.86% with 9 perfect centums; 37.5% A/A*
                grades in Cambridge A-Level 2026 examinations.
              </p>
            </div>
            <div className="rounded-sm border border-border-warm bg-white p-6">
              <Globe2 className="h-6 w-6 text-gold-dark" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-navy">
                Global Alumnae Destinations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Recent graduates have earned placements at LSE, NYU, University of Melbourne,
                University of Toronto, Georgia Tech, University of Delhi, JNU, and NIFT.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-sm border border-border-warm bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              Reported Graduate University Destinations (Not Official Institutional Partners)
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ACADEMICS_DATA.universities.slice(0, 14).map((uni) => (
                <span
                  key={uni}
                  className="rounded-sm border border-border-warm bg-ivory px-3 py-1 text-xs font-medium text-navy"
                >
                  {uni}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold">
              <Link
                href="/academics/results"
                className="text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                View Academic Results
              </Link>
              <Link
                href="/achievements"
                className="text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                Explore Awards &amp; Achievements
              </Link>
              <Link
                href="/alumni"
                className="text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                Explore Alumnae Network
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13: Parent & Alumni Testimonials */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Community Voices"
            title="Words from Parents, Alumnae, and Pastoral Faculty"
            description="Authentic perspectives published by Ecole Globale families, graduates, and residential educators."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-border-warm bg-white p-6"
              >
                <blockquote className="text-sm leading-relaxed text-slate-muted">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-border-warm pt-4">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border-warm">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-navy">{item.name}</p>
                    <p className="text-xs text-slate-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Section 14: Latest News & Insights */}
      <section className="border-y border-border-warm bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Parent Resources & Insights"
              title="Guides on Boarding Education in Dehradun"
              description="Practical, research-backed articles helping families evaluate curricula, pastoral care, admissions, and residential life."
            />
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
            >
              <span>All Articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-gold-dark">
                        {post.category}
                      </span>
                      <span className="text-slate-muted">{post.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                      <Link href={`/blog/${post.slug}`} className="hover:text-gold-dark">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">{post.excerpt}</p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark"
                    >
                      <span>Read More<span className="sr-only">: {post.title}</span></span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 15: Frequently Asked Questions */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Frequently Asked Questions"
            title="Answers for Prospective Boarding Families"
            description="Key questions about admissions, CBSE and Cambridge pathways, boarding houses, campus safety, and fees."
          />
          <div className="mt-10">
            <FaqAccordion items={homeFaqs} />
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-gold-dark"
            >
              <span>View All Frequently Asked Questions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 16: Admissions CTA */}
      <AdmissionsCtaSection />
    </>
  );
}
