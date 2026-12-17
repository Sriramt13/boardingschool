'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/data/faqs';

interface FaqAccordionProps {
  items: FaqItem[];
  showCategories?: boolean;
}

const CATEGORIES = ['All', 'Admissions', 'Academics', 'Boarding & Safety', 'Campus & Fees'] as const;

export function FaqAccordion({ items, showCategories = false }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {showCategories && (
        <div
          role="tablist"
          aria-label="FAQ Categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  const first = (category === 'All'
                    ? items
                    : items.filter((i) => i.category === category))[0];
                  setOpenId(first?.id ?? null);
                }}
                className={`rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-navy bg-navy text-white'
                    : 'border-border-warm bg-white text-charcoal hover:border-navy/40 hover:bg-ivory'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-border-warm border-y border-border-warm">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const btnId = `faq-btn-${item.id}`;
          return (
            <div key={item.id} className="py-1">
              <h3 className="font-sans text-base font-medium sm:text-lg">
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-navy transition-colors hover:text-gold-dark"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className="pb-5 pr-8 text-sm leading-relaxed text-slate-muted sm:text-base"
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
