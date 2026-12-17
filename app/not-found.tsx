import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-muted">
          The page you are looking for may have moved or does not exist. Explore our primary
          school pages below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/admissions/enquiry"
            className="rounded-sm border border-navy/30 px-6 py-3 text-sm font-semibold text-navy hover:bg-ivory"
          >
            Admission Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
