import { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function AboutPage() {
  const { data, navigate } = useSite();
  const { settings } = data;

  useEffect(() => {
    updatePageSeo({
      title: `من نحن | ${settings.siteName}`,
      description:
        'تعرف على منهجية العمل في سباك الجبيل للسباكة والكهرباء: دقة التشخيص، جودة الخامات، والالتزام بالمواعيد في الجبيل والجبيل الصناعية.',
      canonicalPath: '/about',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'من نحن', item: getCanonicalUrl('/about') },
        ],
      },
    });
  }, [settings.siteName]);

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'من نحن' }]} />

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm font-bold text-[#1E3A8A] block">عن مؤسستنا ونهجنا المهني</span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102554] leading-snug">
              {settings.siteName}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              نعمل في تقديم خدمات السباكة والكهرباء والصيانة المنزلية في مدينة الجبيل والجبيل
              الصناعية، مع تركيز أساسي على جودة التشخيص وتنفيذ الإصلاحات والتركيبات بأسلوب
              منظم يحافظ على سلامة المبنى وتشطيباته.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              نؤمن بأن الصيانة الموثوقة تبدأ بالوضوح مع العميل: تحديد سبب المشكلة الفعلي،
              اختيار قطع الغيار المناسبة، الاتفاق المسبق على تفاصيل العمل والتكلفة، ثم اختبار
              التشغيل قبل التسليم.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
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
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'معايير التنفيذ',
              desc: 'اختبار ضغط مواسير المياه عند التأسيس أو الإصلاح، والتأكد من عزل وتأمين التوصيلات الكهربائية وفق الأحمال الصحيحة.',
            },
            {
              title: 'الوضوح والأمانة',
              desc: 'لا نبدأ بأي أعمال إضافية إلا بعد شرحها للعميل والاتفاق عليها، مع تقديم نصائح عملية تمنع تكرار الأعطال.',
            },
            {
              title: 'تكامل السباكة والكهرباء',
              desc: 'توفر التخصصين معاً يتيح معالجة الأنظمة المشتركة مثل السخانات والمضخات والعوامات الكهربائية بكفاءة عالية.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <ShieldCheck className="w-6 h-6 text-[#F59E0B]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-[#102554]">{card.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#102554]">
              اطّلع على خدماتنا أو اطلب معاينة لمنزلك
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              يسعدنا خدمتك في كافة أحياء الجبيل والجبيل الصناعية.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 font-bold text-sm text-[#102554] hover:border-[#1E3A8A]"
            >
              <span>تصفح الخدمات</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>طلب خدمة الآن</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
