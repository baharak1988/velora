import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { UI_TEXT } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { GiftBanner } from '../components/GiftBanner';
import { TrustStrip } from '../components/TrustStrip';
import { SafeImage } from '../components/SafeImage';

export const HomePage: React.FC = () => {
  const { t, dir, lang } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  // Reference displays the 4 core hero category cards cleanly across the row
  const heroCategories = CATEGORIES.filter((c) => c.slug !== 'gourmet');
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const [carouselPage, setCarouselPage] = useState(0);
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(featuredProducts.length / itemsPerPage));
  const visibleFeatured = featuredProducts.slice(
    carouselPage * itemsPerPage,
    carouselPage * itemsPerPage + itemsPerPage
  );

  const featuredArticles = ARTICLES.slice(0, 3);

  const nextSlide = () => setCarouselPage((p) => (p + 1) % totalPages);
  const prevSlide = () => setCarouselPage((p) => (p - 1 + totalPages) % totalPages);

  return (
    <div className="bg-[#F7EBDD]">
      {/* A. CINEMATIC HERO SECTION — Matched 1:1 to Approved Reference */}
      <section className="relative overflow-hidden bg-[#28150E]">
        <div className="relative min-h-[500px] sm:min-h-[560px] md:min-h-[650px] lg:min-h-[700px] flex items-start md:items-center pt-24 pb-20 md:pt-20 md:pb-20">
          <SafeImage
            src="/src/assets/images/velora_hero_showcase_1797189793063.jpg"
            alt={t(UI_TEXT.hero.headlineMain)}
            className={`absolute inset-0 w-full h-full object-cover object-[38%_center] ${
              dir === 'rtl' ? 'md:object-left' : 'md:object-right scale-x-[-1]'
            }`}
          />

          {/* Mobile: top-down scrim keeps upper copy crisp while leaving the lower chocolate & coffee showcase bright.
              Desktop (md+): directional espresso scrim on the text side. */}
          <div
            className={`absolute inset-0 bg-gradient-to-b from-[#28150E]/88 via-[#28150E]/45 via-55% to-transparent ${
              dir === 'rtl'
                ? 'md:bg-gradient-to-l md:from-[#28150E]/92 md:via-[#28150E]/55 md:to-transparent'
                : 'md:bg-gradient-to-r md:from-[#28150E]/92 md:via-[#28150E]/55 md:to-transparent'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-16 md:h-28 bg-gradient-to-t from-[#F7EBDD] via-[#F7EBDD]/60 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-center md:text-start mx-auto md:mx-0"
            >
              <h1 className="font-editorial">
                <span className="block text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#D8AE70] mb-2.5 md:mb-3.5 leading-tight">
                  {lang === 'fa' ? 'ولورا' : 'VELORA'}
                </span>
                <span className="block text-2xl sm:text-4xl lg:text-5xl font-bold text-[#FFF8F0] leading-[1.48] text-balance">
                  {lang === 'fa'
                    ? 'جایی که طعم‌ها به زیبایی می‌رسند...'
                    : 'Where Flavors Meet Pure Elegance...'}
                </span>
              </h1>

              <p className="mt-2.5 md:mt-4 text-xs sm:text-base text-[#EBD3B8] leading-relaxed max-w-md mx-auto md:mx-0">
                {lang === 'fa'
                  ? 'شکلات، قهوه و سوغاتی‌های خاص در یک تجربه لوکس'
                  : 'Artisanal chocolates, specialty coffee, and curated keepsakes in one luxury experience.'}
              </p>

              <div className="mt-5 md:mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  to="/shop"
                  className="btn-gold-shimmer inline-flex items-center gap-2 bg-gradient-to-b from-[#DFB87A] to-[#C4904B] hover:brightness-105 text-[#28150E] font-bold text-xs sm:text-sm px-6 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-lg transition-all whitespace-nowrap"
                >
                  <span>{lang === 'fa' ? 'اکنون خرید کنید' : 'Shop Now'}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>

              {/* Scroll indicator matching reference */}
              <div className="hidden md:flex items-center gap-3 mt-10 opacity-75">
                <div className="w-5 h-8 rounded-full border border-[#D8AE70]/70 flex items-start justify-center p-1">
                  <span className="w-1 h-2 rounded-full bg-[#D8AE70] animate-bounce" />
                </div>
                <span className="w-16 h-px bg-gradient-to-r from-[#D8AE70]/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. FOUR PROMINENT CATEGORY CARDS */}
      <section className="relative z-10 -mt-12 sm:-mt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {heroCategories.map((category, idx) => (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* C. FEATURED PRODUCTS CAROUSEL — «محصولات محبوب ولورا» */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Decorative Title with Flanking Gold Lines */}
          <div className="flex flex-col items-center text-center mb-4">
            <div className="flex items-center gap-4 w-full max-w-3xl justify-center">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C99752]/70" />
              <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#38251B] whitespace-nowrap">
                {lang === 'fa' ? 'محصولات محبوب ولورا' : 'VELORA Signature Favorites'}
              </h2>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C99752]/70" />
            </div>
            <p className="text-xs sm:text-sm text-[#70432D] mt-2">
              {t(UI_TEXT.home.featuredSubtitle)}
            </p>
          </div>

          {/* "View All Products" pill aligned to end side like reference */}
          <div className="flex justify-end mb-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#452514] bg-gradient-to-b from-[#EBD3B8] to-[#DFB87A]/70 hover:from-[#DFB87A] hover:to-[#C99752] border border-[#C99752]/40 px-4 py-2 rounded-full transition-all shadow-xs"
            >
              <span>{t(UI_TEXT.home.viewAll)}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Product Grid with Outer Circular Carousel Arrows */}
          <div className="relative">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={t({ fa: 'قبلی', en: 'Previous' })}
              className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 ${
                dir === 'rtl' ? '-right-12' : '-left-12'
              } w-9 h-9 rounded-full bg-[#FFF8F0] border border-[#EBD3B8] hover:border-[#C99752] items-center justify-center text-[#452514] shadow-sm cursor-pointer z-10`}
            >
              {dir === 'rtl' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={carouselPage}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {visibleFeatured.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={t({ fa: 'بعدی', en: 'Next' })}
              className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 ${
                dir === 'rtl' ? '-left-12' : '-right-12'
              } w-9 h-9 rounded-full bg-[#FFF8F0] border border-[#EBD3B8] hover:border-[#C99752] items-center justify-center text-[#452514] shadow-sm cursor-pointer z-10`}
            >
              {dir === 'rtl' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile/Tablet Arrows + Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous"
              className="xl:hidden w-8 h-8 rounded-full bg-[#FFF8F0] border border-[#EBD3B8] flex items-center justify-center text-[#452514]"
            >
              {dir === 'rtl' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCarouselPage(idx)}
                  aria-label={`Page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    carouselPage === idx ? 'w-6 bg-[#C99752]' : 'w-2 bg-[#D8AE70]/45 hover:bg-[#947963]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next"
              className="xl:hidden w-8 h-8 rounded-full bg-[#FFF8F0] border border-[#EBD3B8] flex items-center justify-center text-[#452514]"
            >
              {dir === 'rtl' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </section>

      {/* D. BRAND STORY SECTION — Asymmetric Dramatic Editorial Split */}
      <section className="relative overflow-hidden bg-[#F7EBDD] py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-[#FFF8F0] border border-[#EBD3B8] shadow-md grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Copy Side (Right in RTL) */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center bg-gradient-to-b from-[#FFF8F0] to-[#F7EBDD]">
              <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#38251B] leading-snug">
                {lang === 'fa' ? 'داستان ولورا' : 'The Story of VELORA'}
              </h2>
              <p className="text-sm sm:text-base font-bold text-[#70432D] mt-2">
                {t(UI_TEXT.home.storySubtitle)}
              </p>
              <p className="mt-4 text-xs sm:text-sm text-[#70432D] leading-relaxed">
                {t(UI_TEXT.home.storyBody)}
              </p>
              <div className="mt-6">
                <Link
                  to="/about"
                  className="btn-gold-shimmer inline-flex items-center gap-2 bg-gradient-to-b from-[#DFB87A] to-[#C4904B] hover:brightness-105 text-[#28150E] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-xs transition-all whitespace-nowrap"
                >
                  <span>{t(UI_TEXT.home.storyCta)}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Cacao & Coffee Visual + Video Trigger */}
            <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[380px] bg-[#28150E]">
              <SafeImage
                src="/src/assets/images/velora_gourmet_treats_1797189795691.jpg"
                alt={t(UI_TEXT.home.storyTitle)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#28150E]/65 via-[#28150E]/20 to-transparent flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(true)}
                  className="group flex flex-col items-center gap-2.5 cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-[#28150E]/65 backdrop-blur-sm border-2 border-[#D8AE70] flex items-center justify-center text-[#FFF8F0] shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-[#D8AE70] text-[#D8AE70] ms-0.5" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#FFF8F0] drop-shadow">
                    {t(UI_TEXT.home.watchStory)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. WIDE CURVED DARK CHOCOLATE GIFT BANNER */}
      <GiftBanner />

      {/* F. JOURNAL PREVIEW — 3 Editorial Articles */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#38251B]">
                {t(UI_TEXT.home.journalTitle)}
              </h2>
              <p className="text-xs sm:text-sm text-[#947963] mt-1">
                {t(UI_TEXT.home.journalSubtitle)}
              </p>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#70432D] hover:text-[#C99752] transition-colors whitespace-nowrap"
            >
              <span>{t(UI_TEXT.home.allArticles)}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="group bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#EBD3B8]"
                  >
                    <SafeImage
                      src={article.image}
                      alt={t(article.title)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#947963]">
                      <span className="font-semibold text-[#70432D]">
                        {t(article.categoryLabel)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(article.readingTime)}</span>
                    </div>
                    <Link to={`/journal/${article.slug}`}>
                      <h3 className="text-base font-bold text-[#38251B] group-hover:text-[#70432D] mt-2 leading-snug">
                        {t(article.title)}
                      </h3>
                    </Link>
                    <p className="text-xs text-[#947963] mt-2 line-clamp-2 leading-relaxed">
                      {t(article.excerpt)}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#452514] hover:text-[#C99752] transition-colors"
                  >
                    <span>{t(UI_TEXT.home.readMore)}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. TRUST STRIP ABOVE ESPRESSO FOOTER */}
      <TrustStrip />

      {/* Atelier Story Modal */}
      <AnimatePresence>
        {storyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setStoryModalOpen(false)}
              className="fixed inset-0 bg-[#28150E]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-w-2xl w-full bg-[#FFF8F0] border border-[#C99752]/50 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-video bg-[#28150E]">
                <SafeImage
                  src="/src/assets/images/velora_hero_showcase_1797189793063.jpg"
                  alt="VELORA Atelier"
                  className="w-full h-full object-cover opacity-90"
                />
                <button
                  type="button"
                  onClick={() => setStoryModalOpen(false)}
                  aria-label="Close"
                  className="absolute top-4 end-4 w-9 h-9 rounded-full bg-[#28150E]/80 text-[#FFF8F0] flex items-center justify-center hover:bg-[#452514] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-editorial text-2xl font-bold text-[#38251B]">
                  {lang === 'fa'
                    ? 'درون کارگاه شکلات و برشته‌کاری ولورا'
                    : 'Inside the VELORA Atelier & Roastery'}
                </h3>
                <p className="text-sm text-[#70432D] mt-3 leading-relaxed">
                  {lang === 'fa'
                    ? 'هر صبح در کارگاه ولورا با انتخاب دانه‌های کاکائوی تک‌خاستگاه اکوادور و برشته‌کاری دقیق عربیکای ارتفاعات اتیوپی آغاز می‌شود. شکلات‌سازان ما ترافل‌ها را با دست شکل می‌دهند و پک‌های هدیه با روبان ساتن طلایی مهر و موم می‌شوند.'
                    : 'Every morning inside the VELORA atelier begins with stone-conched single-origin cacao and small-batch Arabica roasting. Each truffle is hand-finished and dressed in satin ribbons before leaving our studio.'}
                </p>
                <div className="mt-5 flex justify-end">
                  <Link
                    to="/about"
                    onClick={() => setStoryModalOpen(false)}
                    className="bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs font-semibold px-5 py-2.5 rounded-xl"
                  >
                    {t(UI_TEXT.home.storyCta)}
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
