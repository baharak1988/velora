import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { CategoryCard } from '../components/CategoryCard';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, lang, toLocalDigits } = useLanguage();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const category = CATEGORIES.find((c) => c.slug === slug);

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    const base = PRODUCTS.filter((p) => p.category === category.slug);
    const typed = typeFilter === 'all' ? base : base.filter((p) => p.productType === typeFilter);
    return [...typed].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceToman - b.priceToman;
      if (sortBy === 'price-desc') return b.priceToman - a.priceToman;
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, sortBy, typeFilter]);

  if (!category) {
    return <NotFoundPage />;
  }

  const relatedCategories = CATEGORIES.filter((c) => c.slug !== category.slug);
  const availableTypes = Array.from(
    new Set(PRODUCTS.filter((p) => p.category === category.slug).map((p) => p.productType))
  );

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      {/* Category-Specific Storytelling Hero */}
      <section className="relative bg-[#28150E] text-[#FFF8F0] overflow-hidden">
        <SafeImage
          src={category.heroImage}
          alt={t(category.name)}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28150E] via-[#28150E]/70 to-[#28150E]/50" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F7EBDD] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="mb-4 [&_*]:text-[#EBD3B8]">
            <Breadcrumbs
              items={[
                { label: { fa: 'فروشگاه', en: 'Shop' }, to: '/shop' },
                { label: category.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#D8AE70] mb-2">
                {t(category.accentLabel)}
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FFF8F0] leading-tight">
                {t(category.heroTitle)}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#EBD3B8] max-w-2xl leading-relaxed">
                {t(category.heroSubtitle)}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#452514]/70 backdrop-blur-sm border border-[#C99752]/30 rounded-2xl p-5">
              <p className="text-xs font-semibold text-[#D8AE70] mb-2">
                {t({ fa: 'شاخص‌های طعمی و اصالت', en: 'Tasting & Craft Signature' })}
              </p>
              <p className="text-xs text-[#FFF8F0]/90 leading-relaxed mb-3">
                {t(category.description)}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#D8AE70]">
                {category.tastingNotes.map((note, idx) => (
                  <span key={idx}>• {t(note)}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                typeFilter === 'all'
                  ? 'bg-[#452514] text-[#FFF8F0]'
                  : 'bg-[#F7EBDD] text-[#452514] hover:bg-[#EBD3B8]'
              }`}
            >
              {t({ fa: 'همه', en: 'All' })} ({toLocalDigits(categoryProducts.length)})
            </button>
            {availableTypes.map((pt) => (
              <button
                key={pt}
                type="button"
                onClick={() => setTypeFilter(pt)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  typeFilter === pt
                    ? 'bg-[#452514] text-[#FFF8F0]'
                    : 'bg-[#F7EBDD] text-[#452514] hover:bg-[#EBD3B8]'
                }`}
              >
                {pt}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#947963]">
              {lang === 'fa' ? 'مرتب‌سازی:' : 'Sort:'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-1.5 text-xs font-medium text-[#38251B] cursor-pointer"
            >
              <option value="featured">{t({ fa: 'منتخب ولورا', en: 'Featured' })}</option>
              <option value="price-asc">{t({ fa: 'ارزان‌ترین', en: 'Price: Low to High' })}</option>
              <option value="price-desc">{t({ fa: 'گران‌ترین', en: 'Price: High to Low' })}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-14 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#C99752]">
              {t(category.accentLabel)}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#38251B] mt-1">
              {t(category.storyHighlight)}
            </h2>
          </div>
          <Link
            to="/gifts"
            className="bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl whitespace-nowrap transition-colors"
          >
            {t({ fa: 'مشاهده پک‌های هدیه مرتبط', en: 'Explore Curated Gift Sets' })}
          </Link>
        </div>

        {/* Related Categories */}
        <div className="mt-14">
          <h2 className="font-editorial text-2xl font-bold text-[#38251B] mb-6">
            {t({ fa: 'سایر دسته‌بندی‌های ولورا', en: 'Explore Other Collections' })}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
