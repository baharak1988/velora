import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X, Star, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { CategorySlug } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopPage: React.FC = () => {
  const { t, lang, toLocalDigits, formatPrice } = useLanguage();

  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [maxPriceToman, setMaxPriceToman] = useState<number>(6000000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const pageSize = 6;

  const brands = ['VELORA Atelier', 'VELORA Roast', 'VELORA Heritage'];
  const productTypes = [
    { key: 'artisan', label: { fa: 'دست‌ساز کارگاهی', en: 'Artisan Handmade' } },
    { key: 'single-origin', label: { fa: 'تک‌خاستگاه', en: 'Single-Origin' } },
    { key: 'heritage', label: { fa: 'میراث و اصیل', en: 'Persian Heritage' } },
    { key: 'curated-box', label: { fa: 'پک‌های تشریفاتی', en: 'Curated Boxes' } },
    { key: 'reserve', label: { fa: 'ممتاز و کمیاب', en: 'Reserve Selection' } },
  ];

  const toggleItem = <T extends string>(arr: T[], val: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setPage(1);
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedTypes([]);
    setMaxPriceToman(6000000);
    setInStockOnly(false);
    setMinRating(0);
    setSortBy('featured');
    setPage(1);
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (selectedCategories.length && !selectedCategories.includes(p.category)) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (selectedTypes.length && !selectedTypes.includes(p.productType)) return false;
      if (p.priceToman > maxPriceToman) return false;
      if (inStockOnly && !p.inStock) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceToman - b.priceToman;
      if (sortBy === 'price-desc') return b.priceToman - a.priceToman;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });
  }, [
    selectedCategories,
    selectedBrands,
    selectedTypes,
    maxPriceToman,
    inStockOnly,
    minRating,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedTypes.length > 0 ||
    maxPriceToman < 6000000 ||
    inStockOnly ||
    minRating > 0;

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#EBD3B8]">
        <h2 className="text-base font-bold text-[#38251B]">
          {t({ fa: 'فیلتر محصولات', en: 'Filter Catalog' })}
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-[#70432D] hover:text-[#C99752] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t({ fa: 'پاک کردن', en: 'Reset' })}</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-xs font-bold text-[#452514] mb-3">
          {t({ fa: 'دسته‌بندی', en: 'Category' })}
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label
              key={cat.slug}
              className="flex items-center gap-2.5 text-sm text-[#38251B] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleItem(selectedCategories, cat.slug, setSelectedCategories)}
                className="w-4 h-4 accent-[#452514] rounded cursor-pointer"
              />
              <span>{t(cat.name)}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-[#EBD3B8]/70">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-[#452514]">
            {t({ fa: 'حداکثر قیمت', en: 'Max Price' })}
          </h3>
          <span className="text-xs font-semibold text-[#70432D] tabular-nums">
            {formatPrice(maxPriceToman, Math.round(maxPriceToman / 50000))}
          </span>
        </div>
        <input
          type="range"
          min={1200000}
          max={6000000}
          step={250000}
          value={maxPriceToman}
          onChange={(e) => {
            setPage(1);
            setMaxPriceToman(Number(e.target.value));
          }}
          className="w-full accent-[#C99752] cursor-pointer"
        />
      </div>

      {/* Product Type */}
      <div className="pt-4 border-t border-[#EBD3B8]/70">
        <h3 className="text-xs font-bold text-[#452514] mb-3">
          {t({ fa: 'نوع محصول', en: 'Collection Type' })}
        </h3>
        <div className="space-y-2">
          {productTypes.map((pt) => (
            <label
              key={pt.key}
              className="flex items-center gap-2.5 text-sm text-[#38251B] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(pt.key)}
                onChange={() => toggleItem(selectedTypes, pt.key, setSelectedTypes)}
                className="w-4 h-4 accent-[#452514] rounded cursor-pointer"
              />
              <span>{t(pt.label)}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="pt-4 border-t border-[#EBD3B8]/70">
        <h3 className="text-xs font-bold text-[#452514] mb-3">
          {t({ fa: 'برند / خط تولید', en: 'Atelier Line' })}
        </h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex items-center gap-2.5 text-sm text-[#38251B] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleItem(selectedBrands, brand, setSelectedBrands)}
                className="w-4 h-4 accent-[#452514] rounded cursor-pointer"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability & Rating */}
      <div className="pt-4 border-t border-[#EBD3B8]/70 space-y-3">
        <label className="flex items-center gap-2.5 text-sm text-[#38251B] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setPage(1);
              setInStockOnly(e.target.checked);
            }}
            className="w-4 h-4 accent-[#452514] rounded cursor-pointer"
          />
          <span>{t({ fa: 'فقط کالاهای موجود', en: 'In Stock Only' })}</span>
        </label>

        <div>
          <h3 className="text-xs font-bold text-[#452514] mb-2">
            {t({ fa: 'حداقل امتیاز', en: 'Minimum Rating' })}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[0, 4.5, 4.8, 4.9].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setPage(1);
                  setMinRating(r);
                }}
                className={`px-2.5 py-2 text-xs rounded-lg border transition-colors cursor-pointer inline-flex items-center justify-center gap-1 ${
                  minRating === r
                    ? 'bg-[#452514] text-[#FFF8F0] border-[#452514]'
                    : 'bg-[#F7EBDD] text-[#452514] border-[#EBD3B8] hover:border-[#C99752]'
                }`}
              >
                {r === 0 ? (
                  <span>{t({ fa: 'همه', en: 'All' })}</span>
                ) : (
                  <>
                    <Star className="w-3 h-3 fill-[#C99752] text-[#C99752]" />
                    <span className="tabular-nums">{toLocalDigits(r)}+</span>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      {/* Category Banner */}
      <section className="relative bg-[#28150E] text-[#FFF8F0] overflow-hidden">
        <SafeImage
          src="/src/assets/images/velora_shop_boutique_banner_1797192473996.jpg"
          alt={t({ fa: 'فروشگاه ولورا', en: 'VELORA Boutique Catalog' })}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28150E] via-[#28150E]/75 to-[#28150E]/60" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F7EBDD] to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <div className="mb-4 flex justify-start [&_*]:text-[#EBD3B8]">
            <Breadcrumbs items={[{ label: { fa: 'فروشگاه', en: 'Shop' } }]} />
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF8F0]">
            {t({ fa: 'کلکسیون کامل فروشگاه ولورا', en: 'The VELORA Boutique Collection' })}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EBD3B8] max-w-2xl mx-auto leading-relaxed">
            {t({
              fa: 'مجموعه‌ای دست‌چین از شکلات‌های دست‌ساز تک‌خاستگاه، قهوه‌های تخصصی برشته‌شده، سوغاتی‌های اصیل ایرانی و پک‌های هدیه تشریفاتی.',
              en: 'Explore single-origin chocolates, small-batch roasted coffee, artisan Iranian keepsakes, and bespoke gift hampers.',
            })}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-6 sticky top-28">
              {filterSidebarContent}
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar: Count, Mobile Filter Button & Sorting */}
            <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7EBDD] border border-[#EBD3B8] text-xs font-semibold text-[#452514] cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#C99752]" />
                  <span>{t({ fa: 'فیلترها', en: 'Filters' })}</span>
                </button>
                <p className="text-xs sm:text-sm text-[#70432D] tabular-nums">
                  {lang === 'fa'
                    ? `نمایش ${toLocalDigits(filteredProducts.length)} محصول`
                    : `Showing ${filteredProducts.length} curated items`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="text-xs text-[#947963] whitespace-nowrap">
                  {t({ fa: 'مرتب‌سازی:', en: 'Sort by:' })}
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2 text-xs font-medium text-[#38251B] focus:outline-none focus:border-[#C99752] cursor-pointer"
                >
                  <option value="featured">{t({ fa: 'محبوب‌ترین', en: 'Featured' })}</option>
                  <option value="rating">{t({ fa: 'بالاترین امتیاز', en: 'Highest Rated' })}</option>
                  <option value="price-asc">{t({ fa: 'ارزان‌ترین', en: 'Price: Low to High' })}</option>
                  <option value="price-desc">{t({ fa: 'گران‌ترین', en: 'Price: High to Low' })}</option>
                </select>
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedCategories.map((slug) => {
                  const cat = CATEGORIES.find((c) => c.slug === slug);
                  if (!cat) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => toggleItem(selectedCategories, slug, setSelectedCategories)}
                      className="inline-flex items-center gap-1.5 bg-[#FFF8F0] border border-[#C99752] text-[#452514] text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer hover:bg-[#EBD3B8]/40"
                    >
                      <span>{t(cat.name)}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
                {selectedBrands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleItem(selectedBrands, b, setSelectedBrands)}
                    className="inline-flex items-center gap-1.5 bg-[#FFF8F0] border border-[#C99752] text-[#452514] text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <span>{b}</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                ))}
                {minRating > 0 && (
                  <button
                    type="button"
                    onClick={() => setMinRating(0)}
                    className="inline-flex items-center gap-1.5 bg-[#FFF8F0] border border-[#C99752] text-[#452514] text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <span>{toLocalDigits(minRating)}+ ★</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Products Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-12 text-center">
                <p className="text-base font-bold text-[#38251B]">
                  {t({ fa: 'محصولی با این فیلترها یافت نشد', en: 'No matching products found' })}
                </p>
                <p className="text-xs text-[#947963] mt-1.5">
                  {t({
                    fa: 'فیلترهای انتخابی را تغییر دهید یا بازنشانی کنید.',
                    en: 'Try clearing or adjusting your filter selections.',
                  })}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  {t({ fa: 'نمایش همه محصولات', en: 'Reset Filters' })}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const p = idx + 1;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setPage(p);
                        window.scrollTo({ top: 240, behavior: 'smooth' });
                      }}
                      className={`w-9 h-9 rounded-xl text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        currentPage === p
                          ? 'bg-[#452514] text-[#FFF8F0]'
                          : 'bg-[#FFF8F0] border border-[#EBD3B8] text-[#452514] hover:border-[#C99752]'
                      }`}
                    >
                      {toLocalDigits(p)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#28150E]/60"
          />
          <div className="relative z-10 w-[85%] max-w-sm bg-[#FFF8F0] h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-lg text-[#452514]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterSidebarContent}
          </div>
        </div>
      )}
    </div>
  );
};
