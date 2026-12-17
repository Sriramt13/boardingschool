import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Privacy Information | Ecole Globale Redevelopment Prototype',
  description:
    'Privacy notice for this frontend redevelopment assessment prototype of Ecole Globale International Girls’ School: zero data storage, no tracking, demonstration-only forms.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Assessment Prototype Notice"
        title="Privacy Information"
        subtitle="How privacy and data handling work on this frontend redevelopment assessment site."
        breadcrumbs={[{ name: 'Privacy Information', path: '/privacy-policy' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-base leading-relaxed text-charcoal sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              1. Unofficial Redevelopment Assessment Notice
            </h2>
            <p className="mt-3 text-slate-muted">
              This website is a frontend software engineering and technical SEO redevelopment
              prototype for {SCHOOL_INFO.name}, Dehradun. It is not the school&apos;s official
              admissions or payment system. For official school policies and transactions, please
              visit{' '}
              <a
                href={SCHOOL_INFO.officialUrls.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy underline underline-offset-2"
              >
                www.ecoleglobale.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              2. Zero Personal Data Collection
            </h2>
            <p className="mt-3 text-slate-muted">
              The admission enquiry and campus visit forms on this site run exclusively in your
              browser using client-side validation for demonstration purposes. No form entries are
              transmitted to any server, persisted in a database, or shared with third parties.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              3. Cookies &amp; Analytics
            </h2>
            <p className="mt-3 text-slate-muted">
              This redevelopment prototype does not embed third-party advertising trackers or
              behavioural analytics cookies, ensuring fast initial page loads and strong visitor
              privacy.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              4. Search Engine Indexing Configuration
            </h2>
            <p className="mt-3 text-slate-muted">
              To avoid competing with the school&apos;s official domain, this assessment deployment
              defaults to <code>noindex, nofollow</code> via metadata and <code>robots.txt</code>,
              controlled through the <code>NEXT_PUBLIC_ALLOW_INDEXING</code> environment variable.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
