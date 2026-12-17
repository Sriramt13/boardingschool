import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { SCHOOL_INFO } from '@/data/school';

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-navy-deep text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="inline-block rounded-sm bg-gold px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-navy-deep">
            {SCHOOL_INFO.announcement.badge}
          </span>
          <span className="text-white/90">{SCHOOL_INFO.announcement.session}</span>
          <span className="hidden text-white/40 md:inline" aria-hidden="true">
            |
          </span>
          <span className="hidden text-white/75 md:inline">
            Unofficial Redevelopment Prototype
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SCHOOL_INFO.contact.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-white/90 transition-colors hover:text-gold-light"
          >
            <Phone className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
            <span>{SCHOOL_INFO.contact.phone}</span>
          </a>
          <Link
            href={SCHOOL_INFO.announcement.ctaHref}
            className="inline-flex items-center gap-1 font-semibold text-gold-light transition-colors hover:text-white"
          >
            <span>{SCHOOL_INFO.announcement.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
