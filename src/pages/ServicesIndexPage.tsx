import { useEffect, useState } from 'react';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function ServicesIndexPage() {
  const { data, navigate } = useSite();
  const { settings, services } = data;
  const [filter, setFilter] = useState<'all' | 'plumbing' | 'electrical'>('all');

  useEffect(() => {
    updatePageSeo({
      title: `خدمات السباكة والكهرباء بالجبيل | ${settings.siteName}`,
      description:
        'استعرض جميع خدمات السباكة والكهرباء في الجبيل: إصلاح الأعطال، كشف تسربات المياه، تسليك المجاري، السخانات والمضخات، تمديدات PPR، والمفاتيح والقواطع.',
      canonicalPath: '/services',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'الخدمات',
            item: getCanonicalUrl('/services'),
          },
        ],
      },
    });
  }, [settings.siteName]);

  const list = filter === 'all' ? services : services.filter((s) => s.category === filter);

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'جميع الخدمات' }]} />

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102554]">
              خدمات السباكة والكهرباء والصيانة المنزلية بالجبيل
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              تغطي خدماتنا أعمال التأسيس والإصلاح والصيانة الدورية للسباكة والكهرباء في الجبيل
              والجبيل الصناعية. اختر الخدمة لعرض التفاصيل الكاملة وخطوات العمل.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildTelHref(settings.internationalPhone)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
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

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
            {[
              { id: 'all' as const, label: `الكل (${services.length})` },
              {
                id: 'plumbing' as const,
                label: `السباكة (${services.filter((s) => s.category === 'plumbing').length})`,
              },
              {
                id: 'electrical' as const,
                label: `الكهرباء (${services.filter((s) => s.category === 'electrical').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-sm font-bold rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-600 hover:text-[#102554]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((srv) => (
            <article
              key={srv.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col hover:border-[#1E3A8A]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs text-slate-500 font-medium">
                  {srv.category === 'plumbing' ? 'خدمات السباكة' : 'خدمات الكهرباء'} · الجبيل
                </span>
                <span className="w-10 h-10 rounded-lg bg-[#F7F9FC] border border-slate-200 flex items-center justify-center text-[#1E3A8A]">
                  <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#102554] mb-2">
                <a
                  href={`/services/${srv.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/services/${srv.slug}`);
                  }}
                  className="hover:text-[#1E3A8A]"
                >
                  {srv.title}
                </a>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">{srv.summary}</p>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={`/services/${srv.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/services/${srv.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#102554]"
                >
                  <span>تفاصيل الخدمة</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={buildTelHref(settings.internationalPhone)}
                  className="text-xs font-bold text-[#102554] hover:text-[#1E3A8A] tabular-nums"
                >
                  {settings.phone}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
