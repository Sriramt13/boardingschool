import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { BLOG_ARTICLES } from '@/data/blog';

export const metadata = createPageMetadata({
  title: 'News, Parent Guides & Boarding Insights | Ecole Globale',
  description:
    'Read parent guides on choosing a boarding school in Dehradun, CBSE vs Cambridge curricula, safety & pastoral care, sports, and girls’ leadership.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Editorial Guides"
        title="News & Parent Insights"
        subtitle="Thoughtful guidance on residential schooling in Dehradun, curriculum selection, pastoral care, and student life."
        breadcrumbs={[{ name: 'News & Blog', path: '/blog' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient articles={BLOG_ARTICLES} />
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
