import { useEffect } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const { data } = useSite();
  const { settings } = data;
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'سياسة الخصوصية' : 'شروط الاستخدام';
  const path = isPrivacy ? '/privacy-policy' : '/terms';

  useEffect(() => {
    updatePageSeo({
      title: `${title} | ${settings.siteName}`,
      description: isPrivacy
        ? `سياسة الخصوصية وحماية بيانات التواصل في موقع ${settings.siteName}.`
        : `شروط استخدام الموقع الإلكتروني وخدمات الصيانة لدى ${settings.siteName}.`,
      canonicalPath: path,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: title, item: getCanonicalUrl(path) },
        ],
      },
    });
  }, [isPrivacy, path, settings.siteName, title]);

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: title }]} />

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#102554]">{title}</h1>

          {isPrivacy ? (
            <div className="space-y-5 text-slate-700 text-base leading-relaxed">
              <p>
                نحترم في <strong>{settings.siteName}</strong> خصوصية زوار موقعنا، ونوضح هنا كيفية
                تعاملنا مع البيانات المقدمة عبر نموذج الطلب أو قنوات التواصل المباشرة.
              </p>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  1. البيانات التي نجمعها
                </h2>
                <p>
                  نجمع فقط البيانات التي تدخلها طوعاً عند طلب خدمة أو إرسال استفسار، وتشمل الاسم
                  ورقم الجوال ونوع الخدمة المطلوبة ووصف المشكلة.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  2. الغرض من استخدام البيانات
                </h2>
                <p>
                  تُستخدم هذه البيانات حصراً للتواصل معك، وتنسيق موعد المعاينة أو تنفيذ خدمة
                  الصيانة المطلوبة، ولا يتم بيعها أو مشاركتها مع أي أطراف تسويقية خارجية.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  3. تعديل أو حذف البيانات
                </h2>
                <p>
                  يمكنك في أي وقت التواصل معنا عبر الرقم {settings.phone} لطلب تحديث أو حذف
                  بيانات طلبك من سجلاتنا.
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-5 text-slate-700 text-base leading-relaxed">
              <p>
                باستخدامك موقع <strong>{settings.siteName}</strong> فإنك توافق على الشروط والأحكام
                التالية المنظمة لطلب خدمات السباكة والكهرباء والصيانة المنزلية.
              </p>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  1. طبيعة المعلومات والمقالات
                </h2>
                <p>
                  المقالات الإرشادية المنشورة في المدونة تهدف للتوعية العامة والصيانة الوقائية،
                  ولا تغني عن الفحص الميداني المباشر من فني مختص خاصة في الأعطال الكهربائية
                  والتسربات المخفية.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  2. الاتفاق على الخدمة والتكلفة
                </h2>
                <p>
                  يتم تحديد نطاق العمل النهائي وتكلفة التنفيذ وقطع الغيار بعد المعاينة أو الاتفاق
                  الواضح مع العميل قبل الشروع في التنفيذ الفعلي.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl font-bold text-[#102554]">
                  3. التعديل والتواصل
                </h2>
                <p>
                  للاستفسار حول شروط الخدمة أو أي ملاحظات متعلقة بالتنفيذ، يرجى التواصل مباشرة على
                  الرقم {settings.phone}.
                </p>
              </section>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
