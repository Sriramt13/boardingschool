'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '@/data/gallery';

const CATEGORIES = ['All', 'Campus', 'Academics', 'Boarding', 'Sports', 'Arts & Events'] as const;

export function GalleryClient({ images }: { images: GalleryImage[] }) {
  const [category, setCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    category === 'All' ? images : images.filter((img) => img.category === category);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, filtered.length]);

  const current = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      {/* Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter gallery photos by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              className={`rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? 'border-navy bg-navy text-white'
                  : 'border-border-warm bg-white text-charcoal hover:bg-ivory'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Photo Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group overflow-hidden rounded-sm border border-border-warm bg-white text-left transition-colors hover:border-gold"
          >
            <div className="relative aspect-[16/10] bg-ivory">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                {item.category}
              </p>
              <p className="mt-1 font-serif text-base font-semibold text-navy">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Accessible Lightbox */}
      {current && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${current.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/90 p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-sm bg-white p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {current.category} · {activeIndex + 1} / {filtered.length}
                </p>
                <p className="font-serif text-lg font-semibold text-navy">{current.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image lightbox"
                className="rounded-sm p-2 text-slate-muted hover:bg-ivory hover:text-navy"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-navy-deep">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous image"
                className="inline-flex items-center gap-1.5 rounded-sm border border-border-warm px-4 py-2 text-sm font-medium text-navy hover:bg-ivory"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                aria-label="Next image"
                className="inline-flex items-center gap-1.5 rounded-sm border border-border-warm px-4 py-2 text-sm font-medium text-navy hover:bg-ivory"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
