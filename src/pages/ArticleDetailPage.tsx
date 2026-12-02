import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, MessageCircle, Phone, Share2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildTelHref, buildWhatsappUrl, getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function ArticleDetailPage({ slug }: { slug: string }) {
  const { data, navigate } = useSite();
  const { settings, articles, services } = data;
  const article = articles.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const articleUrl = getCanonicalUrl(`/blog/${article.slug}`);
    updatePageSeo({
      title: article.metaTitle,
      description: article.metaDescription,
      canonicalPath: `/blog/${article.slug}`,
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.metaDescription,
          datePublished: article.publishedAt,
          publisher: {
            '@type': 'Organization',
            name: settings.siteName,
            url: getCanonicalUrl('/'),
          },
          mainEntityOfPage: articleUrl,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'المدونة',
              item: getCanonicalUrl('/blog'),
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: article.title,
              item: articleUrl,
            },
          ],
        },
      ],
    });
  }, [article, settings.siteName]);

  if (!article) {
    return (
      <div className="py-20 text-center max-w-xl mx-auto px-4 space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#102554]">المقال غير موجود</h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="px-5 py-2.5 rounded-lg bg-[#1E3A8A] text-white font-bold text-sm"
        >
          العودة إلى المدونة
        </button>
      </div>
    );
  }

  const linkedServices = services.filter((s) => article.relatedServiceSlugs.includes(s.slug));
  const relatedArticles = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const shareUrl = getCanonicalUrl(`/blog/${article.slug}`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored safely
    }
  };

  return (
    <div className="py-10 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', href: '/' },
            { label: 'المدونة', href: '/blog' },
            { label: article.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
            <header className="space-y-4 pb-6 border-b border-slate-200">
              <div className="text-xs sm:text-sm text-slate-500 font-medium flex flex-wrap items-center gap-2">
                <span className="text-[#1E3A8A] font-bold">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102554] leading-snug">
                {article.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {article.excerpt}
              </p>
            </header>

            {article.sections.length > 1 && (
              <nav
                aria-label="محاور المقال"
                className="bg-[#F7F9FC] border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <h2 className="font-display text-sm font-bold text-[#102554]">محاور المقال:</h2>
                <ul className="space-y-1.5 text-sm">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.heading}>
                      <a
                        href={`#sec-${idx}`}
                        className="text-[#1E3A8A] hover:underline font-medium"
                      >
                        0{idx + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="space-y-8">
              {article.sections.map((sec, idx) => (
                <section key={sec.heading} id={`sec-${idx}`} className="space-y-3 scroll-mt-24">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#102554]">
                    {sec.heading}
                  </h2>
                  <p className="text-slate-700 text-base leading-[1.85]">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#102554]">
                <Share2 className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                <span>مشاركة المقال</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-bold text-[#102554] hover:bg-slate-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                      <span>تم نسخ الرابط</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${article.title}\n${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10B981] text-white text-xs sm:text-sm font-bold hover:bg-[#059669] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>مشاركة عبر واتساب</span>
                </a>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {linkedServices.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#102554]">
                  خدمات مرتبطة بالمقال
                </h2>
                <div className="space-y-3">
                  {linkedServices.map((srv) => (
                    <a
                      key={srv.id}
                      href={`/services/${srv.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/services/${srv.slug}`);
                      }}
                      className="block p-3.5 rounded-lg bg-[#F7F9FC] border border-slate-200 hover:border-[#1E3A8A] transition-colors space-y-1"
                    >
                      <span className="font-display font-bold text-sm text-[#102554] block">
                        {srv.shortTitle}
                      </span>
                      <span className="text-xs text-slate-600 line-clamp-2 block">
                        {srv.summary}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-[#102554] text-white rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold">هل تواجه نفس المشكلة في منزلك؟</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                تواصل مع فريق {settings.siteName} لفحص العطل وإصلاحه بأمان في الجبيل.
              </p>
              <div className="space-y-2.5">
                <a
                  href={buildTelHref(settings.internationalPhone)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#F59E0B] text-[#102554] font-bold text-sm tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>اتصل: {settings.phone}</span>
                </a>
                <a
                  href={buildWhatsappUrl(
                    settings.whatsappNumber,
                    `السلام عليكم، قرأت مقال (${article.title}) وأحتاج استشارة أو فحصاً.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#10B981] text-white font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>واتساب</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <h2 className="font-display text-2xl font-extrabold text-[#102554] mb-6">
              مقالات أخرى قد تهمك
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-slate-500 font-medium">{rel.category}</span>
                    <h3 className="font-display text-base font-bold text-[#102554]">
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/blog/${rel.slug}`);
                        }}
                        className="hover:text-[#1E3A8A]"
                      >
                        {rel.title}
                      </a>
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{rel.excerpt}</p>
                  </div>
                  <a
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog/${rel.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A]"
                  >
                    <span>قراءة المقال</span>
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
