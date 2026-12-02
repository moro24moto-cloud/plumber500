import { MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl } from '../utils/seo.ts';

export function Footer() {
  const { data, navigate } = useSite();
  const { settings, services } = data;

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#102554] text-slate-200 border-t border-[#1E3A8A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-20 md:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand Identity */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-block font-display text-xl font-extrabold text-white"
            >
              {settings.siteName}
            </a>
            <p className="text-sm text-slate-300 leading-relaxed">
              خدمات السباكة والكهرباء والصيانة المنزلية وفق معايير عمل دقيقة وتنفيذ نظيف والتزام
              بالمواعيد.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'الصفحة الرئيسية', href: '/' },
                { label: 'جميع الخدمات', href: '/services' },
                { label: 'معرض الأعمال', href: '/gallery' },
                { label: 'من نحن', href: '/about' },
                { label: 'المدونة والنصائح', href: '/blog' },
                { label: 'اتصل بنا', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="font-display text-base font-bold text-white mb-4">أبرز الخدمات</h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 7).map((srv) => (
                <li key={srv.id}>
                  <a
                    href={`/services/${srv.slug}`}
                    onClick={(e) => go(e, `/services/${srv.slug}`)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {srv.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-white mb-4">التواصل المباشر</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{settings.workingHoursText}</p>
            <div className="space-y-2.5">
              <a
                href={buildTelHref(settings.internationalPhone)}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#1E3A8A] hover:bg-[#2546a3] text-white text-sm font-bold transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span>اتصال: {settings.phone}</span>
              </a>
              <a
                href={buildWhatsappUrl(
                  settings.whatsappNumber,
                  'السلام عليكم، أود الاستفسار عن خدمات السباكة والكهرباء في الجبيل.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#10B981] hover:bg-[#0ea572] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {settings.siteName}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => go(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              سياسة الخصوصية
            </a>
            <a
              href="/terms"
              onClick={(e) => go(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              شروط الاستخدام
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
