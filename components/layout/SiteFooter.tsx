import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { SCHOOL_INFO } from '@/data/school';

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/30 bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* School Overview */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-sm bg-white px-3 py-2">
              <Image
                src="/images/brand/ecole-globale-logo.png"
                alt="Ecole Globale International Girls' School logo"
                width={150}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Established in {SCHOOL_INFO.established}, {SCHOOL_INFO.name} is a 40-acre fully
              residential girls&apos; boarding school in Dehradun offering CBSE and Cambridge
              International education from Grades IV to XII.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-white/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{SCHOOL_INFO.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <a href={SCHOOL_INFO.contact.phoneHref} className="hover:text-gold-light">
                  {SCHOOL_INFO.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <a href={`mailto:${SCHOOL_INFO.contact.email}`} className="hover:text-gold-light">
                  {SCHOOL_INFO.contact.email}
                </a>
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
              <a
                href={SCHOOL_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-white/20 px-3 py-1.5 text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                Facebook
              </a>
              <a
                href={SCHOOL_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-white/20 px-3 py-1.5 text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                Instagram
              </a>
              <a
                href={SCHOOL_INFO.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-white/20 px-3 py-1.5 text-white/85 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                X (Twitter)
              </a>
            </div>
          </div>

          {/* About */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-gold-light">About School</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.about.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-gold-light">Academics &amp; Life</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.academics.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/student-life" className="text-white/80 transition-colors hover:text-white">
                  Student Life &amp; Clubs
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/80 transition-colors hover:text-white">
                  News &amp; Parent Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions & Boarding */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-gold-light">
              Admissions &amp; Boarding
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.boardingAdmissions.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-sm border border-white/15 bg-white/5 p-3 text-xs text-white/80">
              <p className="font-semibold text-gold-light">Official Admissions</p>
              <a
                href={SCHOOL_INFO.officialUrls.admissions}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-white underline underline-offset-2 hover:text-gold-light"
              >
                <span>ecoleglobaleadmissions.com</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs text-white/70">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {SCHOOL_INFO.name}, Dehradun. Redevelopment Assessment
              Prototype.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/faq" className="hover:text-white">
                FAQs
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </div>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-white/60">
            Notice: This site is an unofficial frontend redevelopment prototype built for a software
            engineering internship assessment. All institutional information and photography are
            sourced from official Ecole Globale channels for educational evaluation only.
          </p>
        </div>
      </div>
    </footer>
  );
}
