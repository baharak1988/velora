import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { useAccount } from '../context/AccountContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { SafeImage } from '../components/SafeImage';

export const SearchPage: React.FC = () => {
  const { t, dir, toLocalDigits } = useLanguage();
  const { recentSearches, addSearchHistory, clearSearchHistory } = useAccount();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQ = searchParams.get('q') || '';
  const [inputVal, setInputVal] = useState(initialQ);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const suggestions = [
    { fa: 'شکلات تلخ', en: 'Dark Chocolate' },
    { fa: 'اسپرسو', en: 'Espresso' },
    { fa: 'پک هدیه', en: 'Gift Box' },
    { fa: 'زعفران', en: 'Saffron' },
    { fa: 'پسته', en: 'Pistachio' },
  ];

  const activeQuery = (searchParams.get('q') || inputVal).trim().toLowerCase();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();
    if (clean) {
      addSearchHistory(clean);
      setSearchParams({ q: clean });
    } else {
      setSearchParams({});
    }
  };

  const triggerSuggestion = (term: string) => {
    setInputVal(term);
    addSearchHistory(term);
    setSearchParams({ q: term });
  };

  const results = useMemo(() => {
    if (!activeQuery) {
      return { products: [], articles: [] };
    }
    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.fa.toLowerCase().includes(activeQuery) ||
        p.name.en.toLowerCase().includes(activeQuery) ||
        p.shortDesc.fa.toLowerCase().includes(activeQuery) ||
        p.shortDesc.en.toLowerCase().includes(activeQuery) ||
        p.category.toLowerCase().includes(activeQuery)
    );
    const matchedArticles = ARTICLES.filter(
      (a) =>
        a.title.fa.toLowerCase().includes(activeQuery) ||
        a.title.en.toLowerCase().includes(activeQuery) ||
        a.excerpt.fa.toLowerCase().includes(activeQuery) ||
        a.excerpt.en.toLowerCase().includes(activeQuery)
    );
    return { products: matchedProducts, articles: matchedArticles };
  }, [activeQuery]);

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: { fa: 'جستجو', en: 'Search' } }]} />

        <div className="mt-6 max-w-3xl mx-auto text-center">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B]">
            {t({ fa: 'جستجو در دنیای ولورا', en: 'Search VELORA Boutique' })}
          </h1>
          <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#947963] absolute top-1/2 -translate-y-1/2 start-4" />
              <input
                type="search"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={t({
                  fa: 'نام شکلات، قهوه، سوغات یا مقاله را بنویسید...',
                  en: 'Search chocolates, coffee, souvenirs, or journal stories...',
                })}
                className="w-full bg-[#FFF8F0] border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-2xl ps-12 pe-4 py-3.5 text-sm text-[#38251B] shadow-xs"
              />
            </div>
            <button
              type="submit"
              className="btn-gold-shimmer bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-semibold text-sm px-6 py-3.5 rounded-2xl cursor-pointer transition-colors"
            >
              {t({ fa: 'جستجو', en: 'Search' })}
            </button>
          </form>

          {/* Suggestions */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-[#947963]">
              {t({ fa: 'پیشنهادها:', en: 'Popular:' })}
            </span>
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => triggerSuggestion(t(s))}
                className="px-3 py-1 rounded-lg bg-[#FFF8F0] border border-[#EBD3B8] hover:border-[#C99752] text-xs text-[#452514] cursor-pointer"
              >
                {t(s)}
              </button>
            ))}
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#947963]">
              <Clock className="w-3.5 h-3.5 text-[#C99752]" />
              <span>{t({ fa: 'جستجوهای اخیر:', en: 'Recent:' })}</span>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => triggerSuggestion(term)}
                  className="underline hover:text-[#452514] cursor-pointer"
                >
                  {term}
                </button>
              ))}
              <button
                type="button"
                onClick={clearSearchHistory}
                aria-label="Clear search history"
                className="text-[#947963] hover:text-[#8B2E2E] p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Results or Popular Categories */}
        {activeQuery ? (
          <div className="mt-12 space-y-12">
            {results.products.length === 0 && results.articles.length === 0 ? (
              <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-12 text-center max-w-xl mx-auto">
                <p className="text-base font-bold text-[#38251B]">
                  {t({ fa: 'نتیجه‌ای برای جستجوی شما پیدا نشد', en: 'No matching results found' })}
                </p>
                <p className="text-xs text-[#947963] mt-1.5">
                  {t({
                    fa: 'واژه‌های عمومی‌تر مانند شکلات، قهوه، زعفران یا هدیه را امتحان کنید.',
                    en: 'Try broader terms like chocolate, coffee, saffron, or gift.',
                  })}
                </p>
              </div>
            ) : (
              <>
                {results.products.length > 0 && (
                  <section>
                    <h2 className="font-editorial text-2xl font-bold text-[#38251B] mb-5">
                      {t({ fa: 'محصولات مرتبط', en: 'Matching Products' })} (
                      {toLocalDigits(results.products.length)})
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {results.products.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </section>
                )}

                {results.articles.length > 0 && (
                  <section>
                    <h2 className="font-editorial text-2xl font-bold text-[#38251B] mb-5">
                      {t({ fa: 'مقالات مرتبط', en: 'Matching Journal Stories' })} (
                      {toLocalDigits(results.articles.length)})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {results.articles.map((art) => (
                        <Link
                          key={art.id}
                          to={`/journal/${art.slug}`}
                          className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl overflow-hidden hover:shadow-md transition-all"
                        >
                          <div className="aspect-[4/3] overflow-hidden">
                            <SafeImage
                              src={art.image}
                              alt={t(art.title)}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="text-sm font-bold text-[#38251B]">{t(art.title)}</h3>
                            <p className="text-xs text-[#947963] mt-1 line-clamp-2">
                              {t(art.excerpt)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        ) : (
          <section className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-editorial text-2xl font-bold text-[#38251B]">
                {t({ fa: 'دسته‌بندی‌های محبوب', en: 'Popular Categories' })}
              </h2>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70432D] hover:text-[#C99752]"
              >
                <span>{t({ fa: 'همه محصولات', en: 'All Products' })}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {CATEGORIES.map((c) => (
                <CategoryCard key={c.slug} category={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
