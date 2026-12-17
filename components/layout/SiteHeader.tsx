'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { MAIN_NAV } from '@/data/navigation';
import { SCHOOL_INFO } from '@/data/school';
import { useEnquiryModal } from '@/components/admissions/EnquiryModalProvider';

export function SiteHeader() {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeAllMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex shrink-0 items-center gap-3 focus-visible:rounded-sm"
          aria-label="Ecole Globale International Girls' School Home"
        >
          <Image
            src="/images/brand/ecole-globale-logo.png"
            alt="Ecole Globale International Girls' School logo"
            width={155}
            height={52}
            priority
            className="h-10 w-auto object-contain xl:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav ref={navRef} aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {MAIN_NAV.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href + '/'));
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeAllMenus}
                  className={`whitespace-nowrap rounded-sm px-2 py-2 text-[13px] font-medium transition-colors xl:px-2.5 xl:text-sm ${
                    isActive
                      ? 'text-navy underline decoration-gold decoration-2 underline-offset-8'
                      : 'text-charcoal hover:text-navy'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`whitespace-nowrap rounded-sm py-2 pl-2 pr-0.5 text-[13px] font-medium transition-colors xl:pl-2.5 xl:pr-1 xl:text-sm ${
                      isActive
                        ? 'text-navy underline decoration-gold decoration-2 underline-offset-8'
                        : 'text-charcoal hover:text-navy'
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${item.label} submenu`}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className="inline-flex min-h-7 min-w-7 items-center justify-center rounded-sm p-1.5 text-slate-muted transition-colors hover:text-navy"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full w-72 pt-1.5">
                    <div className="rounded-sm border border-border-warm bg-white p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeAllMenus}
                          className="block rounded-sm px-3 py-2.5 transition-colors hover:bg-ivory"
                        >
                          <span className="block text-sm font-semibold text-navy">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="mt-0.5 block text-xs text-slate-muted">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          <button
            type="button"
            onClick={() => openModal('Admission Enquiry')}
            className="hidden whitespace-nowrap rounded-sm bg-navy px-3.5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-navy-soft sm:inline-flex xl:px-4 xl:text-sm"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-warm text-navy transition-colors hover:bg-ivory xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-border-warm bg-white px-4 py-4 shadow-lg xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="max-h-[75vh] space-y-1 overflow-y-auto">
            {MAIN_NAV.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="block rounded-sm px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="border-b border-border-warm/60 pb-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeAllMenus}
                      className="flex-1 rounded-sm px-3 py-2.5 text-base font-medium text-navy hover:bg-ivory"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-label={`Toggle ${item.label} links`}
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="p-2.5 text-slate-muted"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {expanded && item.children && (
                    <div className="space-y-1 pb-2 pl-5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeAllMenus}
                          className="block rounded-sm px-3 py-2 text-sm text-slate-muted hover:bg-ivory hover:text-navy"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal('Admission Enquiry');
                }}
                className="w-full rounded-sm bg-navy px-4 py-3 text-center text-sm font-semibold text-white hover:bg-navy-soft"
              >
                Apply Now — {SCHOOL_INFO.announcement.badge}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
