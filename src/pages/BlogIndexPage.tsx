import { useEffect, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { getCanonicalUrl, updatePageSeo } from '../utils/seo.ts';

export function BlogIndexPage() {
  const { data, navigate } = useSite();
  const { settings, articles } = data;
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('الكل');

  useEffect(() => {
    updatePageSeo({
      title: `المدونة والنصائح الهندسية | ${settings.siteName}`,
      description:
        'مقالات وإرشادات عملية حول كشف تسربات المياه، ضعف ضغط الماء، صيانة السخانات، وفحص الأعطال الكهربائية المنزلية في الجبيل.',
      canonicalPath: '/blog',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: getCanonicalUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'المدونة', item: getCanonicalUrl('/blog') },
        ],
      },
    });
  }, [settings.siteName]);

  const categories = ['الكل', ...Array.from(new Set(articles.map((a) => a.category)))];

  const filtered = articles.filter((art) => {
    const matchesCat = selectedCat === 'الكل' || art.category === selectedCat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="py-12 lg:py-16 bg-[#F7F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'الرئيسية', href: '/' }, { label: 'المدونة والمقالات' }]} />

        <div className="max-w-3xl mb-8 space-y-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#102554]">
            مدونة الصيانة المنزلية والسباكة والكهرباء
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            مقالات متخصصة ومباشرة تساعدك على فهم أسباب الأعطال الشائعة والتعامل الصحيح معها
            للحفاظ على سلامة منزلك في الجبيل.
          </p>
        </div>

        {/* Search & Category Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  selectedCat === cat
                    ? 'bg-[#1E3A8A] text-white'
                    : 'bg-[#F7F9FC] text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات"
              className="w-full pr-10 pl-3.5 py-2 rounded-lg border border-slate-300 bg-[#F7F9FC] text-sm text-[#102554] focus:bg-white focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-slate-600">
            لا توجد مقالات مطابقة لبحثك. جرّب كلمة بحث أخرى أو اختر تصنيف «الكل».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((art) => (
              <article
                key={art.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col space-y-3 hover:border-[#1E3A8A]/40 transition-colors"
              >
                <div className="text-xs text-slate-500 font-medium flex flex-wrap items-center gap-2">
                  <span className="text-[#1E3A8A] font-bold">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{art.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#102554] leading-snug">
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
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{art.excerpt}</p>
                <a
                  href={`/blog/${art.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/blog/${art.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] pt-3 border-t border-slate-100"
                >
                  <span>قراءة المقال كاملاً</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
