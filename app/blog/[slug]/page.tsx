import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '@/data/blog';
import { createPageMetadata } from '@/lib/seo';
import { getArticleJsonLd } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return createPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    image: article.image,
    type: 'article',
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = BLOG_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <>
      <JsonLd
        data={getArticleJsonLd({
          title: article.title,
          description: article.metaDescription,
          slug: article.slug,
          image: article.image,
        })}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'News & Blog', path: '/blog' },
              { name: article.title, path: `/blog/${article.slug}` },
            ]}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-sm bg-ivory px-3 py-1 font-semibold uppercase tracking-wider text-gold-dark">
              {article.category}
            </span>
            <span className="text-slate-muted">{article.readTime}</span>
            <span className="text-slate-muted">· Ecole Globale Editorial Resource</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-muted">{article.excerpt}</p>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-sm border border-border-warm bg-ivory">
            <Image
              src={article.image}
              alt={article.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-charcoal">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-sm border border-border-warm bg-ivory p-6 text-sm leading-relaxed text-charcoal sm:text-base">
                    {section.bullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Internal Links */}
          <div className="mt-10 rounded-sm border border-gold/40 bg-ivory p-6">
            <h2 className="font-serif text-xl font-semibold text-navy">Explore Related Pages</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {article.internalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-navy/25 bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-border-warm pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border-warm bg-ivory py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
              Related Parent Guides
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((rel) => (
                <article
                  key={rel.slug}
                  className="flex flex-col overflow-hidden rounded-sm border border-border-warm bg-white sm:flex-row"
                >
                  <div className="relative aspect-[16/10] shrink-0 sm:w-48 sm:aspect-auto">
                    <Image
                      src={rel.image}
                      alt={rel.alt}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                      {rel.category}
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                      <Link href={`/blog/${rel.slug}`} className="hover:text-gold-dark">
                        {rel.title}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-muted">{rel.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <AdmissionsCtaSection />
    </>
  );
}
