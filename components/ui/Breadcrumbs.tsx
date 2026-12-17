import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { JsonLd } from '@/components/seo/JsonLd';
import { getBreadcrumbJsonLd } from '@/lib/schema';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  light?: boolean;
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  const fullItems: BreadcrumbItem[] = [{ name: 'Home', path: '/' }, ...items];

  return (
    <>
      <JsonLd data={getBreadcrumbJsonLd(fullItems)} />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
          {fullItems.map((item, idx) => {
            const isLast = idx === fullItems.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${light ? 'text-white/50' : 'text-slate-muted/70'}`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={`font-medium ${light ? 'text-gold-light' : 'text-navy'}`}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={`inline-flex items-center gap-1 transition-colors ${
                      light
                        ? 'text-white/80 hover:text-white'
                        : 'text-slate-muted hover:text-navy'
                    }`}
                  >
                    {idx === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
