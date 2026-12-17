'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Info } from 'lucide-react';
import { SCHOOL_INFO } from '@/data/school';

interface FormState {
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  session: string;
  visitType: string;
  message: string;
  consent: boolean;
}

const INITIAL_STATE: FormState = {
  parentName: '',
  email: '',
  phone: '',
  grade: 'Grade IV',
  session: '2027–2028',
  visitType: 'Admission Enquiry',
  message: '',
  consent: false,
};

const GRADES = [
  'Grade IV',
  'Grade V',
  'Grade VI',
  'Grade VII',
  'Grade VIII',
  'Grade IX (CBSE)',
  'Grade IX (Cambridge IGCSE)',
  'Grade X',
  'Grade XI (CBSE)',
  'Grade XI (Cambridge AS/A Level)',
  'Grade XII',
];

export function AdmissionEnquiryForm({
  compact = false,
  defaultIntent = 'Admission Enquiry',
}: {
  compact?: boolean;
  defaultIntent?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    visitType: defaultIntent,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [validatedPreview, setValidatedPreview] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d][\d\s-]{7,16}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number including country or area code.';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please acknowledge the demonstration notice before continuing.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setValidatedPreview(true);
    }
  };

  if (validatedPreview) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-gold/50 bg-ivory p-6 text-charcoal"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-semibold text-navy">
              Demonstration Form Validated
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-muted">
              Thank you, <strong className="text-navy">{form.parentName}</strong>. Because this website
              is an <strong className="text-navy">unofficial frontend redevelopment prototype</strong>, no
              personal details were transmitted, stored, or submitted to Ecole Globale International
              Girls&apos; School.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              To submit a real admission enquiry or book an official campus tour for{' '}
              <strong>{form.grade}</strong> ({form.session}), please use the school&apos;s official
              admissions channels below:
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SCHOOL_INFO.officialUrls.admissions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
              >
                <span>Official Admissions Portal</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SCHOOL_INFO.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
              >
                <span>Call {SCHOOL_INFO.contact.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setValidatedPreview(false);
                  setForm({ ...INITIAL_STATE, visitType: defaultIntent });
                }}
                className="text-sm font-medium text-slate-muted underline underline-offset-4 hover:text-navy"
              >
                Reset demonstration form
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-sm border border-border-warm bg-ivory px-3.5 py-2.5 text-xs leading-relaxed text-slate-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
        <span>
          <strong>Frontend Assessment Demonstration:</strong> Client-side validation is active; no
          data is transmitted or stored. For official admissions, visit{' '}
          <a
            href={SCHOOL_INFO.officialUrls.admissions}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline underline-offset-2"
          >
            ecoleglobaleadmissions.com
          </a>
          .
        </span>
      </div>

      <div className={compact ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-5 sm:grid-cols-2'}>
        <div>
          <label htmlFor="enquiry-parent-name" className="mb-1.5 block text-sm font-medium text-navy">
            Parent / Guardian Name <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="enquiry-parent-name"
            name="parentName"
            type="text"
            autoComplete="name"
            required
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? 'err-parentName' : undefined}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
            placeholder="Full name"
          />
          {errors.parentName && (
            <p id="err-parentName" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="mb-1.5 block text-sm font-medium text-navy">
            Email Address <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
            placeholder="parent@example.com"
          />
          {errors.email && (
            <p id="err-email" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="mb-1.5 block text-sm font-medium text-navy">
            Phone Number <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone && (
            <p id="err-phone" role="alert" className="mt-1 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-grade" className="mb-1.5 block text-sm font-medium text-navy">
            Interested Grade
          </label>
          <select
            id="enquiry-grade"
            name="grade"
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
          >
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-session" className="mb-1.5 block text-sm font-medium text-navy">
            Preferred Academic Session
          </label>
          <select
            id="enquiry-session"
            name="session"
            value={form.session}
            onChange={(e) => setForm({ ...form, session: e.target.value })}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
          >
            <option value="2027–2028">2027–2028 (April Intake)</option>
            <option value="2028–2029">2028–2029 (Advance Enquiry)</option>
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-intent" className="mb-1.5 block text-sm font-medium text-navy">
            Enquiry Type
          </label>
          <select
            id="enquiry-intent"
            name="visitType"
            value={form.visitType}
            onChange={(e) => setForm({ ...form, visitType: e.target.value })}
            className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
          >
            <option value="Admission Enquiry">Admission Enquiry</option>
            <option value="Book a Campus Visit">Book a Campus Visit</option>
            <option value="Fee & Curriculum Information">Fee &amp; Curriculum Information</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="mb-1.5 block text-sm font-medium text-navy">
          Message / Questions (Optional)
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-sm border border-border-warm bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-navy"
          placeholder="Share any questions regarding CBSE/Cambridge pathways, boarding houses, or campus visits..."
        />
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-muted sm:text-sm">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'err-consent' : undefined}
            className="mt-1 h-4 w-4 rounded border-border-warm text-navy focus:ring-gold"
          />
          <span>
            I understand this is a frontend demonstration form and no personal information will be
            stored or transmitted to the school.
          </span>
        </label>
        {errors.consent && (
          <p id="err-consent" role="alert" className="mt-1 text-xs font-medium text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          className="rounded-sm bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
        >
          Validate Enquiry Demo
        </button>
        <a
          href={SCHOOL_INFO.officialUrls.admissions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark underline underline-offset-4 hover:text-navy"
        >
          <span>Apply on Official Portal</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </form>
  );
}
