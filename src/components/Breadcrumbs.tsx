import { ChevronLeft } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { navigate } = useSite();

  return (
    <nav aria-label="مسار التنقل" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href!);
                  }}
                  className="hover:text-[#1E3A8A] transition-colors font-medium"
                >
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? 'text-[#102554] font-semibold' : ''}>{item.label}</span>
              )}
              {!isLast && <ChevronLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
