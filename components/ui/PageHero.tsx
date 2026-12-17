import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs: BreadcrumbItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image = '/images/campus/ecole-globale-inner-campus.webp',
  imageAlt = "Ecole Globale International Girls' School campus in Dehradun",
  breadcrumbs,
  ctaLabel,
  ctaHref,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/85 to-navy-deep/70"
          aria-hidden="true"
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Breadcrumbs items={breadcrumbs} light />
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          {subtitle}
        </p>
        {ctaLabel && ctaHref && (
          <div className="mt-7">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-light"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
