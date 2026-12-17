import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { AdmissionEnquiryForm } from '@/components/admissions/AdmissionEnquiryForm';
import { SCHOOL_INFO } from '@/data/school';

export const metadata = createPageMetadata({
  title: 'Contact Us — Campus Address & Admissions Phone | Ecole Globale',
  description:
    'Contact Ecole Globale International Girls’ School at Village Horawalla, Near Sahaspur, Dehradun – 248197 or call +91 9557291888 for admissions enquiries.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Dehradun, Uttarakhand"
        title="Contact Ecole Globale"
        subtitle="Connect with our admissions and campus outreach team for school visits, curriculum guidance, or general information."
        breadcrumbs={[{ name: 'Contact Us', path: '/contact' }]}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-border-warm bg-ivory p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-navy">Campus Address</h2>
              <p className="flex items-start gap-3 text-sm leading-relaxed text-charcoal sm:text-base">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>{SCHOOL_INFO.address.full}</span>
              </p>
              <p className="flex items-center gap-3 text-sm text-charcoal sm:text-base">
                <Phone className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <a href={SCHOOL_INFO.contact.phoneHref} className="font-semibold hover:underline">
                  {SCHOOL_INFO.contact.phone}
                </a>
              </p>
              <p className="flex items-center gap-3 text-sm text-charcoal sm:text-base">
                <Mail className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <a href={`mailto:${SCHOOL_INFO.contact.email}`} className="hover:underline">
                  {SCHOOL_INFO.contact.email}
                </a>
              </p>
            </div>

            <div className="rounded-sm border border-border-warm bg-white p-6 space-y-3">
              <h3 className="font-serif text-xl font-semibold text-navy">Verified Official Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={SCHOOL_INFO.officialUrls.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-navy underline underline-offset-2 hover:text-gold-dark"
                  >
                    <span>Official Website (ecoleglobale.com)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SCHOOL_INFO.officialUrls.admissions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-navy underline underline-offset-2 hover:text-gold-dark"
                  >
                    <span>Official Admissions Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SCHOOL_INFO.officialUrls.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-navy underline underline-offset-2 hover:text-gold-dark"
                  >
                    <span>Google Campus Location Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
              Send an Enquiry (Demonstration)
            </h2>
            <p className="mt-2 mb-6 text-sm text-slate-muted">
              Client-side validation demonstration only; no data is transmitted or stored.
            </p>
            <div className="rounded-sm border border-border-warm bg-white p-6 sm:p-8">
              <AdmissionEnquiryForm defaultIntent="Book a Campus Visit" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
