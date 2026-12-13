import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';

export const JournalPage: React.FC = () => {
  const { t, dir, toLocalDigits } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const featuredArticle = ARTICLES[0];
  const pageSize = 6;

  const categories = [
    { key: 'all', label: { fa: 'همه مقالات', en: 'All Stories' } },
    { key: 'coffee', label: { fa: 'قهوه', en: 'Coffee' } },
    { key: 'chocolate', label: { fa: 'شکلات', en: 'Chocolate' } },
    { key: 'souvenirs', label: { fa: 'سوغات ایرانی', en: 'Iranian Heritage' } },
    { key: 'gifting', label: { fa: 'آداب هدیه', en: 'Gifting' } },
    { key: 'lifestyle', label: { fa: 'سبک زندگی', en: 'Lifestyle' } },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      if (category !== 'all' && art.category !== category) return false;
      if (
        q &&
        !art.title.fa.toLowerCase().includes(q) &&
        !art.title.en.toLowerCase().includes(q) &&
        !art.excerpt.fa.toLowerCase().includes(q) &&
        !art.excerpt.en.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-6">
        <Breadcrumbs items={[{ label: { fa: 'مجله ولورا', en: 'Journal' } }]} />

        <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#C99752] mb-2">
              {t({ fa: 'نشریه طعم، هنر و سبک زندگی', en: 'VELORA Editorial Magazine' })}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#38251B]">
              {t({ fa: 'مجله ولورا', en: 'The VELORA Journal' })}
            </h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#947963] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setPage(1);
                setQuery(e.target.value);
              }}
              placeholder={t({ fa: 'جستجو در مقالات...', en: 'Search articles...' })}
              className="w-full bg-[#FFF8F0] border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl ps-10 pe-4 py-2.5 text-sm text-[#38251B]"
            />
          </div>
        </div>

        {/* Featured Editorial Spotlight */}
        {featuredArticle && category === 'all' && !query && (
          <Link
            to={`/journal/${featuredArticle.slug}`}
            className="mt-10 group bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#28150E]">
              <SafeImage
                src={featuredArticle.image}
                alt={t(featuredArticle.title)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs text-[#947963]">
                <span className="font-semibold text-[#C99752]">
                  {t({ fa: 'مقاله برگزیده', en: 'Featured Story' })}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t(featuredArticle.readingTime)}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#38251B] mt-3 leading-snug group-hover:text-[#70432D] transition-colors">
                {t(featuredArticle.title)}
              </h2>
              <p className="text-sm text-[#70432D] mt-3 leading-relaxed">
                {t(featuredArticle.excerpt)}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#452514]">
                <span>{t({ fa: 'مطالعه کامل مقاله', en: 'Read Full Essay' })}</span>
                <ArrowIcon className="w-4 h-4 text-[#C99752]" />
              </div>
            </div>
          </Link>
        )}

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => {
                setCategory(cat.key);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                category === cat.key
                  ? 'bg-[#452514] text-[#FFF8F0]'
                  : 'bg-[#FFF8F0] border border-[#EBD3B8] text-[#452514] hover:border-[#C99752]'
              }`}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {paginated.length === 0 ? (
          <div className="mt-10 bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-12 text-center">
            <p className="text-base font-bold text-[#38251B]">
              {t({ fa: 'مقاله‌ای یافت نشد.', en: 'No articles matched your query.' })}
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((article) => (
              <article
                key={article.id}
                className="group bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#EBD3B8]"
                  >
                    <SafeImage
                      src={article.image}
                      alt={t(article.title)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#947963]">
                      <span className="font-semibold text-[#70432D]">
                        {t(article.categoryLabel)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(article.publishedAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(article.readingTime)}</span>
                    </div>
                    <Link to={`/journal/${article.slug}`}>
                      <h3 className="text-lg font-bold text-[#38251B] mt-2 leading-snug group-hover:text-[#70432D]">
                        {t(article.title)}
                      </h3>
                    </Link>
                    <p className="text-xs sm:text-sm text-[#947963] mt-2 line-clamp-2 leading-relaxed">
                      {t(article.excerpt)}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#452514] hover:text-[#C99752]"
                  >
                    <span>{t({ fa: 'ادامه مطالعه', en: 'Read Story' })}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-xl text-xs font-semibold tabular-nums cursor-pointer ${
                  page === i + 1
                    ? 'bg-[#452514] text-[#FFF8F0]'
                    : 'bg-[#FFF8F0] border border-[#EBD3B8] text-[#452514]'
                }`}
              >
                {toLocalDigits(i + 1)}
              </button>
            ))}
          </div>
        )}
      </div>

      <NewsletterSection />
    </div>
  );
};
