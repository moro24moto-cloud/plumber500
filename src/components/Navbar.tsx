import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref } from '../utils/seo.ts';

const NAV_LINKS = [
  { label: 'الخدمات', href: '/services' },
  { label: 'معرض الأعمال', href: '/gallery' },
  { label: 'من نحن', href: '/about' },
  { label: 'المدونة', href: '/blog' },
  { label: 'اتصل بنا', href: '/contact' },
];

export function Navbar() {
  const { data, currentPath, navigate } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    navigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-display text-sm sm:text-base lg:text-lg font-extrabold text-[#102554] whitespace-nowrap truncate min-w-0 tracking-tight hover:text-[#1E3A8A] transition-colors"
        >
          سباك الجبيل للسباكة والكهرباء - خدمة 24 ساعة
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav aria-label="القائمة الرئيسية" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPath === link.href ||
              (link.href !== '/' && currentPath.startsWith(`${link.href}/`));
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[#1E3A8A] border-[#F59E0B] font-bold'
                    : 'border-transparent hover:text-[#1E3A8A] hover:border-slate-300'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildTelHref(data.settings.internationalPhone)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-[#1E3A8A] hover:bg-[#102554] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
            <span>{data.settings.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#102554] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1">
          {[
            { label: 'الرئيسية', href: '/' },
            ...NAV_LINKS,
          ].map((item) => {
            const isActive = currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.href);
                }}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F7F9FC] text-[#1E3A8A] font-bold'
                    : 'text-[#102554] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <a
              href={buildTelHref(data.settings.internationalPhone)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>اتصل الآن: {data.settings.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
