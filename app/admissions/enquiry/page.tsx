import { ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { AdmissionEnquiryForm } from '@/components/admissions/AdmissionEnquiryForm';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Admission Enquiry & Campus Visit | Ecole Globale Dehradun',
  description:
    'Submit a frontend admission enquiry demonstration or connect with Ecole Globale’s official admissions office for Grades IV to XII in Dehradun.',
  path: '/admissions/enquiry',
});

export default function AdmissionEnquiryPage() {
  return (
    <>
      <PageHero
        eyebrow="Session 2027–2028"
        title="Admission Enquiry"
        subtitle="Explore admissions for Grades IV–XII or arrange a guided visit to our 40-acre Dehradun campus."
        breadcrumbs={[
          { name: 'Admissions', path: '/admissions' },
          { name: 'Admission Enquiry', path: '/admissions/enquiry' },
        ]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
              Enquiry &amp; Campus Tour Request (Demonstration)
            </h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-slate-muted">
              Complete the validated form below to preview the enquiry flow. No personal data is
              saved or sent from this assessment prototype.
            </p>
            <div className="rounded-sm border border-border-warm bg-white p-6 sm:p-8">
              <AdmissionEnquiryForm />
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-gold/50 bg-navy p-6 text-white sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Official School Admissions
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Apply Directly With Ecole Globale
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                For genuine student registrations, fee payments, or official admissions counselling,
                please connect directly through the school&apos;s verified portal:
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={SCHOOL_INFO.officialUrls.admissions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-navy-deep hover:bg-gold-light"
                >
                  <span>ecoleglobaleadmissions.com</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SCHOOL_INFO.officialUrls.registrationPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span>Official Registration Form</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-sm border border-border-warm bg-ivory p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-navy">Admissions Contact</h3>
              <p className="flex items-start gap-2.5 text-sm text-charcoal">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>
                  <a href={SCHOOL_INFO.contact.phoneHref} className="font-semibold hover:underline">
                    {SCHOOL_INFO.contact.phone}
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-sm text-charcoal">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <a href={`mailto:${SCHOOL_INFO.contact.email}`} className="hover:underline">
                  {SCHOOL_INFO.contact.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5 text-sm text-slate-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>{SCHOOL_INFO.address.full}</span>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
