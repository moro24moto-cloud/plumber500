import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ContactFormSection } from '../components/ContactFormSection.tsx';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const { data, navigate } = useSite();
  const { settings, services } = data;
  const service = services.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!service) return;
    updatePageSeo({
      title: service.metaTitle,
      description: service.metaDescription,
      canonicalPath: `/services/${service.slug}`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.metaDescription,
          serviceType: service.shortTitle,
          url: getCanonicalUrl(`/services/${service.slug}`),
          provider: {
            '@type': service.category === 'electrical' ? 'Electrician' : 'Plumber',
            '@id': `${getCanonicalUrl('/')}#business`,
            name: settings.siteName,
            telephone: settings.internationalPhone,
          },
        },
        {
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
            {
              '@type': 'ListItem',
              position: 3,
              name: service.shortTitle,
              item: getCanonicalUrl(`/services/${service.slug}`),
            },
          ],
        },
        ...(service.faqs.length > 0
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: service.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ]
          : []),
      ],
    });
  }, [service, settings]);

  if (!service) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4 space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#102554]">الخدمة غير موجودة</h1>
        <p className="text-slate-600 text-sm">
          لم يتم العثور على صفحة الخدمة المطلوبة. يمكنك العودة إلى قائمة الخدمات الرئيسية.
        </p>
        <button
          type="button"
          onClick={() => navigate('/services')}
          className="px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm"
        >
          عرض جميع الخدمات
        </button>
      </div>
    );
  }

  const relatedServices = services
    .filter(
      (s) =>
        s.slug !== service.slug &&
        (service.relatedSlugs.includes(s.slug) || s.category === service.category)
    )
    .slice(0, 3);

  return (
    <div className="py-10 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'الخدمات', href: '/services' },
            { label: service.shortTitle },
          ]}
        />

        {/* Hero Header for the Service (Image-Free Architectural Layout) */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
              <ServiceIcon name={service.iconName} className="w-5 h-5 text-[#1E3A8A]" />
              <span>{service.category === 'plumbing' ? 'خدمات السباكة' : 'خدمات الكهرباء'}</span>
              <span aria-hidden="true">·</span>
              <span>فحص وتنفيذ دقيق</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102554] leading-snug">
              {service.title}
            </h1>

            <p className="text-base text-slate-600 leading-relaxed">{service.summary}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={buildTelHref(settings.internationalPhone)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E3A8A] hover:bg-[#102554] text-white font-bold text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>اتصل الآن: {settings.phone}</span>
            </a>
            <a
              href={buildWhatsappUrl(
                settings.whatsappNumber,
                `السلام عليكم، أود طلب خدمة: ${service.title}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>اطلب الخدمة عبر واتساب</span>
            </a>
          </div>
        </section>

        {/* Main Content + Booking Form Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                تفاصيل الخدمة ونطاق العمل
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">{service.overview}</p>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                المشاكل والأعطال التي نعالجها
              </h2>
              <ul className="space-y-3">
                {service.problemsSolved.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-3 text-slate-700 text-sm sm:text-base"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{problem}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                خطوات الفحص والتنفيذ
              </h2>
              <ol className="space-y-4">
                {service.workSteps.map((stepText, idx) => (
                  <li
                    key={stepText}
                    className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#102554] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed pt-1">
                      {stepText}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                معايير السلامة وجودة التنفيذ
              </h2>
              <ul className="space-y-3">
                {service.qualityStandards.map((std) => (
                  <li
                    key={std}
                    className="flex items-start gap-3 text-slate-700 text-sm sm:text-base"
                  >
                    <ShieldCheck
                      className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{std}</span>
                  </li>
                ))}
              </ul>
            </section>

            {service.faqs.length > 0 && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                  أسئلة شائعة حول {service.shortTitle}
                </h2>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full px-5 py-4 text-right flex items-center justify-between gap-3 hover:bg-slate-50"
                        >
                          <span className="font-display font-bold text-sm sm:text-base text-[#102554]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar Form */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <ContactFormSection defaultService={service.shortTitle} compact />

            <div className="bg-[#102554] text-white rounded-xl p-6 space-y-3">
              <h3 className="font-display text-lg font-bold">هل تفضل التحدث مباشرة؟</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                للحالات الطارئة في الجبيل والجبيل الصناعية يمكنك الاتصال مباشرة على الرقم الموحد.
              </p>
              <a
                href={buildTelHref(settings.internationalPhone)}
                className="inline-flex items-center gap-2 text-[#F59E0B] font-bold text-lg tabular-nums hover:underline"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                <span>{settings.phone}</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <h2 className="font-display text-2xl font-extrabold text-[#102554] mb-6">
              خدمات ذات صلة
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <article
                  key={rel.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-slate-500 font-medium">
                      {rel.category === 'plumbing' ? 'السباكة' : 'الكهرباء'} · الجبيل
                    </span>
                    <h3 className="font-display text-base font-bold text-[#102554]">
                      <a
                        href={`/services/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/services/${rel.slug}`);
                        }}
                        className="hover:text-[#1E3A8A]"
                      >
                        {rel.shortTitle}
                      </a>
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{rel.summary}</p>
                  </div>
                  <a
                    href={`/services/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/services/${rel.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A]"
                  >
                    <span>عرض الخدمة</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
