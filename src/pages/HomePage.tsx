import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { ContactFormSection } from '../components/ContactFormSection.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { ServiceIcon } from '../components/ServiceIcon.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

const WHY_US_ITEMS = [
  {
    title: 'خبرة عملية في السباكة والكهرباء',
    description:
      'تنفيذ أعمال الصيانة والتأسيس المنزلية على يد فنيين متمرسين في أنظمة المياه والكهرباء الحديثة.',
  },
  {
    title: 'دقة في الفحص وتشخيص الأعطال',
    description:
      'تحديد مصدر المشكلة الفعلي قبل البدء بالعمل لتفادي الحلول المؤقتة أو تكرار العطل.',
  },
  {
    title: 'وضوح الاتفاق قبل التنفيذ',
    description:
      'شرح تفاصيل الخدمة المطلوبة والقطع اللازمة والاتفاق على التكلفة بوضوح قبل الشروع في العمل.',
  },
  {
    title: 'تقليل التكسير وحماية التشطيبات',
    description:
      'الاعتماد على الفحص المنظم والأدوات المناسبة لحماية السيراميك والرخام والجدران أثناء الصيانة.',
  },
  {
    title: 'الالتزام بالمواعيد ونظافة الموقع',
    description:
      'احترام وقت العميل والالتزام بترتيب ونظافة مكان العمل بعد استكمال الاختبار والتسليم.',
  },
  {
    title: 'خدمات متكاملة للمنازل والمنشآت',
    description:
      'تغطية أعمال الصيانة للفلل والشقق السكنية والملاحق والمكاتب التجارية في الجبيل.',
  },
];

const WORK_STEPS = [
  {
    step: '01',
    title: 'التواصل عبر الهاتف أو الواتساب',
    description: 'تواصل معنا مباشرة على الرقم الموحد أو أرسل طلبك عبر نموذج الموقع.',
  },
  {
    step: '02',
    title: 'تحديد نوع العطل المطلوب',
    description: 'نستمع لوصف المشكلة أو نستلم تفاصيلها لتجهيز الأدوات المناسبة.',
  },
  {
    step: '03',
    title: 'الاتفاق على تفاصيل الخدمة والتكلفة',
    description: 'تحديد نطاق العمل وقطع الغيار المطلوبة والتكلفة بوضوح قبل التنفيذ.',
  },
  {
    step: '04',
    title: 'تنفيذ العمل بدقة ونظافة',
    description: 'إنجاز الإصلاح أو التركيب وفق أصول الصنعة والسلامة المهنية.',
  },
  {
    step: '05',
    title: 'اختبار التشغيل والتسليم',
    description: 'فحص ضغط المياه أو الأحمال الكهربائية للتأكد من كفاءة واستقرار النتيجة.',
  },
];

const HOME_FAQS = [
  {
    question: 'هل يتم الاتفاق على تكلفة الخدمة قبل بدء العمل؟',
    answer:
      'نعم، بعد معاينة المشكلة أو توضيح تفاصيل المطلوب، يتم إبلاغ العميل بتفاصيل العمل والتكلفة بوضوح والاتفاق عليها قبل التنفيذ.',
  },
  {
    question: 'هل توفرون كشف تسربات المياه بدون تكسير عشوائي؟',
    answer:
      'نعم، نعتمد على فحص خطوط التغذية والضغط وأجهزة الكشف الحراري والصوتي لتحديد موضع الخلل بدقة والحد من أي فتح أو تكسير غير لازم.',
  },
  {
    question: 'هل تشمل خدماتكم صيانة السخانات ومضخات المياه والكهرباء معاً؟',
    answer:
      'نعم، نقدم خدمات السباكة والكهرباء تحت سقف واحد، وهو ما يسهّل صيانة الأجهزة المرتبطة ببعضها مثل السخانات الكهربائية ومضخات الضغط ولوحات القواطع.',
  },
  {
    question: 'كيف يمكنني طلب زيارة فني الآن؟',
    answer:
      'يمكنك الاتصال مباشرة على 0502396169 أو مراسلتنا عبر واتساب أو تعبئة نموذج الطلب في الصفحة لتحديد الموعد المناسب.',
  },
];

export function HomePage() {
  const { data, navigate, refreshSiteData } = useSite();
  const { settings, services, gallery, articles, reviews } = data;
  const [serviceFilter, setServiceFilter] = useState<'all' | 'plumbing' | 'electrical'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revService, setRevService] = useState(services[0]?.shortTitle || 'إصلاح أعطال السباكة');
  const [revComment, setRevComment] = useState('');
  const [revStatus, setRevStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [revSubmitting, setRevSubmitting] = useState(false);

  useEffect(() => {
    updatePageSeo({
      title: `${settings.siteName} | خدمات السباكة والكهرباء والصيانة المنزلية`,
      description:
        'سباك الجبيل للسباكة والكهرباء: خدمات السباكة والكهرباء والصيانة المنزلية، كشف تسربات المياه، تسليك المجاري، السخانات والمضخات، وتمديدات PPR. اتصل 0502396169.',
      canonicalPath: '/',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': ['Plumber', 'Electrician'],
          '@id': `${getCanonicalUrl('/')}#business`,
          name: settings.siteName,
          description: settings.heroSubtitle,
          telephone: settings.internationalPhone,
          url: getCanonicalUrl('/'),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        },
      ],
    });
  }, [settings]);

  const filteredServices =
    serviceFilter === 'all'
      ? services
      : services.filter((s) => s.category === serviceFilter);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevStatus(null);
    setRevSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: revName,
          serviceType: revService,
          comment: revComment,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !json.ok) {
        setRevStatus({ type: 'err', text: json.error || 'تعذر إرسال التقييم.' });
        return;
      }
      setRevStatus({
        type: 'ok',
        text: json.message || 'شكراً لك، تم نشر تجربتك بنجاح.',
      });
      setRevName('');
      setRevComment('');
      await refreshSiteData();
    } catch {
      setRevStatus({ type: 'err', text: 'تعذر الاتصال بالخادم.' });
    } finally {
      setRevSubmitting(false);
    }
  };

  return (
    <div>
      {/* 1. Hero Section — Typographic & Architectural Service Overview (Image-Free) */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Text Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-sm font-bold text-[#1E3A8A] flex items-center gap-2">
                <span>سباكة وكهرباء وصيانة منزلية</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-600 font-medium">فحص وإصلاح وتأسيس</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#102554] leading-[1.28] tracking-tight">
                {settings.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {settings.heroSubtitle}
              </p>

              {/* Primary & Secondary Action Cluster */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={buildTelHref(settings.internationalPhone)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1E3A8A] hover:bg-[#102554] text-white font-bold text-base transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <span>للتواصل الآن: {settings.phone}</span>
                </a>

                <a
                  href={buildWhatsappUrl(
                    settings.whatsappNumber,
                    'السلام عليكم، أحتاج خدمة سباكة أو كهرباء في الجبيل.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-base transition-colors"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>تواصل عبر واتساب</span>
                </a>

                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-[#102554] hover:text-[#1E3A8A] transition-colors"
                >
                  <span>استعراض جميع الخدمات</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Clean unboxed operational pillars */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="block font-bold text-[#102554]">تخصص مزدوج</span>
                  <span className="text-slate-600 text-xs sm:text-sm">سباكة وكهرباء منزلية</span>
                </div>
                <div>
                  <span className="block font-bold text-[#102554]">فحص دقيق</span>
                  <span className="text-slate-600 text-xs sm:text-sm">تحديد العطل قبل التنفيذ</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block font-bold text-[#102554]">استجابة سريعة</span>
                  <span className="text-slate-600 text-xs sm:text-sm">تنسيق مباشر عبر الهاتف والواتساب</span>
                </div>
              </div>
            </div>

            {/* Structured Corporate Capabilities Panel */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl bg-[#102554] text-white p-7 sm:p-8 flex flex-col justify-between gap-6 border border-[#1E3A8A]">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-[#F59E0B]">
                    دليل الخدمات السريع بالجبيل
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                    تخصصات السباكة والكهرباء في مكان واحد
                  </h2>
                  <div className="grid grid-cols-1 gap-3 pt-2">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                      <Wrench className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">أعمال السباكة</h3>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          كشف تسربات المياه، تسليك المجاري، السخانات والمضخات، وتمديدات مواسير PPR.
                        </p>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                      <Zap className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">أعمال الكهرباء</h3>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          معالجة الأعطال والالتماس، صيانة التمديدات، وتركيب المفاتيح وقواطع الطبلون.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-slate-300">رقم التواصل المباشر</span>
                    <span className="font-display text-lg font-extrabold text-[#F59E0B] tabular-nums">
                      {settings.phone}
                    </span>
                  </div>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact');
                    }}
                    className="px-4 py-2.5 rounded-lg bg-white text-[#102554] hover:bg-slate-100 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    احجز موعد زيارة
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Grid (Clean Architectural Cards without Images) */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554]">
                خدمات السباكة والكهرباء المتخصصة
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                نغطي كافة أعمال الإصلاح والتأسيس والصيانة المنزلية في الجبيل ضمن صفحات مستقلة
                تشرح تفاصيل كل خدمة.
              </p>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="تصنيف الخدمات"
              className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start md:self-auto"
            >
              {[
                { id: 'all' as const, label: 'جميع الخدمات' },
                { id: 'plumbing' as const, label: 'أعمال السباكة' },
                { id: 'electrical' as const, label: 'أعمال الكهرباء' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={serviceFilter === tab.id}
                  onClick={() => setServiceFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    serviceFilter === tab.id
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
            {filteredServices.map((srv, idx) => (
              <Reveal key={srv.id} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="h-full flex flex-col bg-white border border-slate-200 rounded-xl p-6 hover:border-[#1E3A8A]/40 transition-colors">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{srv.category === 'plumbing' ? 'خدمات السباكة' : 'خدمات الكهرباء'}</span>
                      <span aria-hidden="true">·</span>
                      <span>الجبيل</span>
                    </div>
                    <span className="w-10 h-10 rounded-lg bg-[#F7F9FC] border border-slate-200 flex items-center justify-center text-[#1E3A8A] shrink-0">
                      <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#102554] mb-2">
                    <a
                      href={`/services/${srv.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/services/${srv.slug}`);
                      }}
                      className="hover:text-[#1E3A8A] transition-colors"
                    >
                      {srv.shortTitle}
                    </a>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                    {srv.summary}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <a
                      href={`/services/${srv.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/services/${srv.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#102554] transition-colors"
                    >
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={buildWhatsappUrl(
                        settings.whatsappNumber,
                        `السلام عليكم، أستفسر عن خدمة: ${srv.shortTitle}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#047857] hover:underline"
                    >
                      طلب عبر واتساب
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us — Real Operational Strengths */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554]">
              لماذا يثق العملاء في خدماتنا؟
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              نلتزم بمبادئ عمل واضحة تضع سلامة المنزل ورضا العميل قبل أي اعتبار آخر.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {WHY_US_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="space-y-2.5 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#102554]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Work Process — 5 Clear Steps */}
      <section className="py-16 lg:py-20 bg-[#102554] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              خطوات العمل من الاتصال حتى التسليم
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              إجراءات واضحة ومنظمة تضمن لك سرعة التنفيذ ومعرفة التفاصيل والتكلفة مسبقاً.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {WORK_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.05}>
                <div className="h-full p-6 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <span className="font-display text-2xl font-extrabold text-[#F59E0B] tabular-nums block">
                    {step.step}.
                  </span>
                  <h3 className="font-display text-base font-bold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Completed Work Highlights (Image-Free Structured Cards) */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554]">
                نماذج من أعمال السباكة والكهرباء
              </h2>
              <p className="text-slate-600 text-base">
                أمثلة على نطاقات التنفيذ والصيانة التي نقدمها للمنازل والمنشآت في الجبيل.
              </p>
            </div>
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                navigate('/gallery');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#102554] whitespace-nowrap shrink-0"
            >
              <span>عرض سجل الأعمال كاملاً</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 h-full flex flex-col">
                  <div className="text-xs text-slate-500 font-medium">
                    <span>{item.categoryLabel}</span>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span>{item.workType}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#102554]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Real Customer Reviews Section */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F9FC] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#102554]">
                  آراء العملاء الحقيقية
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  تُعرض هنا التجارب الفعلية المرسلة من عملائنا بعد تنفيذ الخدمة.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((v) => !v)}
                className="px-4 py-2 rounded-lg bg-white border border-slate-300 hover:border-[#1E3A8A] text-xs sm:text-sm font-bold text-[#102554] transition-colors whitespace-nowrap shrink-0"
              >
                {showReviewForm ? 'إغلاق النموذج' : 'أضف تجربتك'}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5"
              >
                {revStatus && (
                  <div
                    role="status"
                    className={`p-3 rounded-lg text-sm font-medium ${
                      revStatus.type === 'ok'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {revStatus.text}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="الاسم"
                    className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                  <select
                    value={revService}
                    onChange={(e) => setRevService(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.shortTitle}>
                        {s.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="اكتب رأيك حول جودة الخدمة والتنفيذ..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
                <button
                  type="submit"
                  disabled={revSubmitting}
                  className="px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm hover:bg-[#102554] transition-colors"
                >
                  {revSubmitting ? 'جاري الإرسال...' : 'إرسال التقييم'}
                </button>
              </form>
            )}

            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <blockquote
                    key={rev.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
                  >
                    <p className="text-sm text-[#102554] leading-relaxed">«{rev.comment}»</p>
                    <footer className="text-xs text-slate-500 font-medium flex flex-wrap items-center gap-2">
                      <span className="font-bold text-[#102554]">{rev.customerName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{rev.serviceType}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3 text-center">
                <CheckCircle2 className="w-7 h-7 text-[#1E3A8A] mx-auto" aria-hidden="true" />
                <p className="text-sm font-bold text-[#102554]">
                  نلتزم بعرض آراء العملاء الحقيقية فقط دون أي تقييمات مصطنعة
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  إذا سبق وتعاملت معنا، يسعدنا مشاركة تجربتك عبر زر «أضف تجربتك».
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. Latest Blog Articles (Image-Free Editorial Cards) */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554]">
                مقالات ونصائح الصيانة المنزلية
              </h2>
              <p className="text-slate-600 text-base">
                أدلة عملية تساعدك على اكتشاف الأعطال مبكراً والحفاظ على شبكة منزلك.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigate('/blog');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-[#102554] whitespace-nowrap shrink-0"
            >
              <span>تصفح جميع المقالات</span>
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((art, idx) => (
              <Reveal key={art.id} delay={idx * 0.05}>
                <article className="bg-white border border-slate-200 rounded-xl p-6 h-full flex flex-col space-y-3 hover:border-[#1E3A8A]/40 transition-colors">
                  <div className="text-xs text-slate-500 font-medium flex items-center gap-2">
                    <span className="text-[#1E3A8A] font-bold">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102554] leading-snug">
                    <a
                      href={`/blog/${art.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/blog/${art.slug}`);
                      }}
                      className="hover:text-[#1E3A8A] transition-colors"
                    >
                      {art.title}
                    </a>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{art.excerpt}</p>
                  <a
                    href={`/blog/${art.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog/${art.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] pt-2"
                  >
                    <span>قراءة المقال</span>
                    <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554]">
              الأسئلة الشائعة
            </h2>
            <p className="text-slate-600 text-base">
              إجابات واضحة حول خدمات السباكة والكهرباء وآلية العمل في الجبيل.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-[#F7F9FC] overflow-hidden">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-right flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-display font-bold text-base text-[#102554]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Conversion CTA + Quick Contact Form */}
      <section className="py-16 lg:py-20 bg-[#F7F9FC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5 pt-2">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A]">
              <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>تواصل مباشر وسريع</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#102554] leading-snug">
              هل تحتاج إلى فني سباكة أو كهرباء في الجبيل؟
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              تواصل معنا مباشرة عبر الاتصال الهاتفي أو واتساب، أو أرسل وصف المشكلة عبر النموذج
              ليتم التواصل معك وتنسيق الموعد المناسب.
            </p>
            <div className="space-y-3 pt-2">
              <a
                href={buildTelHref(settings.internationalPhone)}
                className="flex items-center justify-center sm:justify-start gap-3 px-6 py-3.5 rounded-lg bg-[#1E3A8A] hover:bg-[#102554] text-white font-bold text-base transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span>اتصل الآن: {settings.phone}</span>
              </a>
              <a
                href={buildWhatsappUrl(
                  settings.whatsappNumber,
                  'السلام عليكم، أحتاج إلى فني سباكة أو كهرباء في الجبيل.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-3 px-6 py-3.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>مراسلة فورية عبر واتساب</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormSection />
          </div>
        </div>
      </section>
    </div>
  );
}
