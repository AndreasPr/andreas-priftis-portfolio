import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/src/data/seo';
import { cn } from '@/src/lib/utils';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn('text-xs font-mono', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[#A1A1AA]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={item.to}>
              {idx > 0 ? (
                <li aria-hidden="true" className="text-[#71717A]">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
              ) : null}
              <li className="min-w-0">
                {isLast ? (
                  <span
                    aria-current="page"
                    className="text-[#F5F5F7] truncate max-w-[260px] sm:max-w-md inline-block align-bottom"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
