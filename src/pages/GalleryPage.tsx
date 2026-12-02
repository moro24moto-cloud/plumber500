import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, Wrench, Zap } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useSite } from '../context/SiteContext.tsx';
import type { GalleryCategory } from '../types/site.ts';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

const CATEGORIES: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'جميع الأعمال' },
  { id: 'plumbing', label: 'إصلاح سباكة' },
  { id: 'piping', label: 'تمديدات مياه' },
  { id: 'electrical', label: 'إصلاح الكهرباء' },
  { id: 'heaters', label: 'تركيب السخانات' },
  { id: 'before-after', label: 'صيانة وتأهيل' },
];

export function GalleryPage() {
  const { data } = useSite();
  const { settings, gallery } = data;
  const [category, setCategory] = useState<GalleryCategory>('all');

  useEffect(() => {
    updatePageSeo({
      title: `سجل الأعمال والمشاريع | ${settings.siteName}`,
      description:
        'استعرض نماذج أعمال السباكة وتمديدات PPR وإصلاح الكهرباء وتركيب السخانات والمضخات المنفذة في الجبيل والجبيل الصناعية.',
      canonicalPath: '/gallery',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'معرض الأعمال',
            item: getCanonicalUrl('/gallery'),
          },
        ],
      },
    });
  }, [settings.siteName]);

  const items = category === 'all' ? gallery : gallery.filter((g) => g.category === category);

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'معرض الأعمال' }]} />

        <div className="max-w-3xl mb-8 space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102554]">
            سجل أعمال السباكة والكهرباء بالجبيل
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            نماذج توضح نطاقات التركيب والتجديد والصيانة الميدانية المنفذة بعناية في المنازل
            والمنشآت بالجبيل والجبيل الصناعية.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                category === cat.id
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-[#1E3A8A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-600">
            لا توجد أعمال مسجلة ضمن هذا التصنيف حالياً.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#1E3A8A]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 font-medium">
                      {item.categoryLabel} · {item.workType}
                    </span>
                    <span className="w-9 h-9 rounded-lg bg-[#F7F9FC] border border-slate-200 flex items-center justify-center text-[#1E3A8A]">
                      {item.category === 'electrical' ? (
                        <Zap className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Wrench className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[#102554] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#047857]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>تنفيذ واختبار تشغيل مكتمل</span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 bg-[#102554] text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              هل لديك عمل مشابه ترغب في تنفيذه بالجبيل؟
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              تواصل معنا الآن لتوضيح المطلوب وتحديد موعد المعاينة والتنفيذ.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildTelHref(settings.internationalPhone)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F59E0B] text-[#102554] font-bold text-sm tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={buildWhatsappUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#10B981] text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
