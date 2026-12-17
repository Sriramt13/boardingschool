'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { BlogArticle } from '@/data/blog';

const CATEGORIES = ['All', 'Admissions Guide', 'Academics', 'Boarding Life', 'Holistic Growth'] as const;

export function BlogListingClient({ articles }: { articles: BlogArticle[] }) {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = articles.filter((a) => {
    const matchesCat = category === 'All' || a.category === category;
    const matchesQuery =
      !normalizedQuery ||
      a.title.toLowerCase().includes(normalizedQuery) ||
      a.excerpt.toLowerCase().includes(normalizedQuery) ||
      a.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Blog categories" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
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

        <div className="relative w-full lg:w-80">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search parent guides..."
            className="w-full rounded-sm border border-border-warm bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal focus:border-navy"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-border-warm bg-ivory p-10 text-center">
          <p className="font-serif text-xl font-semibold text-navy">No matching articles found</p>
          <p className="mt-2 text-sm text-slate-muted">
            Try clearing your search term or selecting All categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white"
            >
              <div className="relative aspect-[16/10] bg-ivory">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                  <h2 className="mt-2 font-serif text-xl font-semibold text-navy">
                    <Link href={`/blog/${post.slug}`} className="hover:text-gold-dark">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">{post.excerpt}</p>
                </div>
                <div className="mt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
