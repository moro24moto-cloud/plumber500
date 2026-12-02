import { useEffect } from 'react';
import { Clock, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ContactFormSection } from '../components/ContactFormSection.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function ContactPage() {
  const { data } = useSite();
  const { settings } = data;

  useEffect(() => {
    updatePageSeo({
      title: `اتصل بنا | ${settings.siteName}`,
      description: `تواصل مع ${settings.siteName} عبر الهاتف ${settings.phone} أو واتساب أو نموذج الطلب الإلكتروني لخدمات السباكة والكهرباء بالجبيل.`,
      canonicalPath: '/contact',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'اتصل بنا',
            item: getCanonicalUrl('/contact'),
          },
        ],
      },
    });
  }, [settings]);

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'اتصل بنا' }]} />

        <div className="max-w-3xl mb-10 space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102554]">
            تواصل مع {settings.siteName}
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            يمكنك الاتصال مباشرة أو مراسلتنا عبر واتساب أو إرسال تفاصيل المشكلة عبر النموذج
            ليتم التواصل معك وتنسيق الزيارة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#102554]">قنوات التواصل المباشر</h2>

              <div className="space-y-3">
                <a
                  href={buildTelHref(settings.internationalPhone)}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#1E3A8A] text-white hover:bg-[#102554] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-slate-200">الاتصال الهاتفي المباشر</span>
                    <span className="font-display font-bold text-lg tabular-nums">
                      {settings.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={buildWhatsappUrl(
                    settings.whatsappNumber,
                    'السلام عليكم، أود التواصل بخصوص خدمة سباكة أو كهرباء في الجبيل.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#10B981] text-white hover:bg-[#059669] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-emerald-50">تواصل سريع عبر واتساب</span>
                    <span className="font-display font-bold text-base">
                      مراسلة واتساب المباشرة
                    </span>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1" aria-hidden="true" />
                  <span>{settings.workingHoursText}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormSection />
          </div>
        </div>
      </div>
    </div>
  );
}
