import { createPageMetadata } from '@/lib/seo';
import { getFaqJsonLd } from '@/lib/schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { AdmissionsCtaSection } from '@/components/home/AdmissionsCtaSection';
import { FAQS } from '@/data/faqs';

export const metadata = createPageMetadata({
  title: 'Frequently Asked Questions (FAQs) | Ecole Globale Dehradun',
  description:
    'Answers to parent questions about Ecole Globale admissions, CBSE & Cambridge curricula, boarding houses, campus safety, medical care, sports, and 2027–28 fees.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={getFaqJsonLd(FAQS)} />

      <PageHero
        eyebrow="Parent Helpdesk"
        title="Frequently Asked Questions"
        subtitle="Clear, verified answers on admissions, academics, pastoral care, safety protocols, and residential life at Ecole Globale."
        breadcrumbs={[{ name: 'FAQs', path: '/faq' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} showCategories />
        </div>
      </section>

      <AdmissionsCtaSection />
    </>
  );
}
