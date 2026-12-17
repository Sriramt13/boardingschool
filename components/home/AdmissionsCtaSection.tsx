'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, Phone } from 'lucide-react';
import { useEnquiryModal } from '@/components/admissions/EnquiryModalProvider';
import { SCHOOL_INFO } from '@/data/school';

export function HeroActionButtons() {
  const { openModal } = useEnquiryModal();
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Link
        href="/about"
        className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-light"
      >
        <span>Explore Our School</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <button
        type="button"
        onClick={() => openModal('Admission Enquiry')}
        className="inline-flex items-center gap-2 rounded-sm border border-white/60 bg-navy-deep/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-navy-deep/80"
      >
        <span>Admission Enquiry</span>
      </button>
    </div>
  );
}

export function AdmissionsCtaSection() {
  const { openModal } = useEnquiryModal();

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #B99A55 0%, transparent 55%), radial-gradient(circle at 80% 20%, #B99A55 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
          Admissions {SCHOOL_INFO.announcement.badge} · Grades IV to XII
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          Her Future Begins Here.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          Discover how Ecole Globale blends CBSE and Cambridge International academics with
          compassionate pastoral care on a serene 40-acre Dehradun campus.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/admissions/enquiry"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-light"
          >
            <span>Admission Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => openModal('Book a Campus Visit')}
            className="inline-flex items-center gap-2 rounded-sm border border-white/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <CalendarCheck className="h-4 w-4 text-gold-light" aria-hidden="true" />
            <span>Book a Campus Visit</span>
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-6 py-3.5 text-sm font-semibold text-gold-light transition-colors hover:bg-gold/10"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Contact Admissions</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
