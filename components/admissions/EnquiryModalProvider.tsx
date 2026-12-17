'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { X } from 'lucide-react';
import { AdmissionEnquiryForm } from './AdmissionEnquiryForm';

interface EnquiryModalContextValue {
  openModal: (intent?: string) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [intent, setIntent] = useState('Admission Enquiry');

  const openModal = useCallback((defaultIntent = 'Admission Enquiry') => {
    setIntent(defaultIntent);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeModal]);

  return (
    <EnquiryModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-border-warm bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close admission enquiry modal"
              className="absolute right-4 top-4 rounded-sm p-1.5 text-slate-muted transition-colors hover:bg-ivory hover:text-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Admissions 2027–28
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-navy sm:text-3xl"
            >
              {intent}
            </h2>
            <p className="mt-2 mb-5 text-sm text-slate-muted">
              Grades IV to XII · Fully Residential Girls&apos; Boarding School in Dehradun
            </p>
            <AdmissionEnquiryForm compact defaultIntent={intent} />
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}
