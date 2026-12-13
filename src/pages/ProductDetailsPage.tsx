import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  Gift,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { UI_TEXT } from '../data/translations';
import { ProductReview } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAccount } from '../context/AccountContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, formatPrice, toLocalDigits, lang } = useLanguage();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { recentlyViewedIds, trackViewedProduct } = useAccount();

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [justAdded, setJustAdded] = useState(false);

  // User-submitted reviews state (merged with product reviews)
  const [customReviews, setCustomReviews] = useState<ProductReview[]>([]);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSaved, setReviewSaved] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id || '');
      setActiveImageIdx(0);
      setQuantity(1);
      trackViewedProduct(product.id);
    }
  }, [product, trackViewedProduct]);

  if (!product) {
    return <NotFoundPage />;
  }

  const category = CATEGORIES.find((c) => c.slug === product.category);
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const displayPriceToman = activeVariant ? activeVariant.priceToman : product.priceToman;
  const displayPriceUsd = activeVariant ? activeVariant.priceUsd : product.priceUsd;
  const wishlisted = isInWishlist(product.id);

  const gallery = product.gallery.length
    ? product.gallery
    : [{ src: product.image, focus: product.imageFocus, caption: product.name }];
  const mainPhoto = gallery[activeImageIdx] || gallery[0];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const recentlyViewed = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const allReviews = [...customReviews, ...product.reviews];

  const handleAdd = () => {
    addToCart(product.id, activeVariant?.id, quantity, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const next: ProductReview = {
      id: `rev-${Date.now()}`,
      author: { fa: reviewAuthor.trim(), en: reviewAuthor.trim() },
      rating: reviewRating,
      date: { fa: 'امروز', en: 'Today' },
      comment: { fa: reviewComment.trim(), en: reviewComment.trim() },
    };
    setCustomReviews((prev) => [next, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setReviewSaved(true);
    setTimeout(() => setReviewSaved(false), 2500);
  };

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: { fa: 'فروشگاه', en: 'Shop' }, to: '/shop' },
              ...(category
                ? [{ label: category.name, to: `/category/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />
        </div>

        {/* Main 2-Column Purchase Module */}
        <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7EBDD] border border-[#EBD3B8]">
              <SafeImage
                src={mainPhoto.src}
                alt={t(product.name)}
                className={`w-full h-full object-cover ${mainPhoto.focus || 'object-center'}`}
              />
              {product.discountPercent && (
                <span className="absolute top-4 start-4 bg-[#28150E] text-[#D8AE70] text-xs font-bold px-3 py-1.5 rounded-lg tabular-nums">
                  {lang === 'fa'
                    ? `${toLocalDigits(product.discountPercent)}٪ تخفیف`
                    : `-${product.discountPercent}% OFF`}
                </span>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((g, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#C99752] shadow-sm'
                        : 'border-[#EBD3B8] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={g.src}
                      alt={t(g.caption)}
                      className={`w-full h-full object-cover ${g.focus || 'object-center'}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#947963]">
                <span className="font-semibold text-[#C99752]">{product.brand}</span>
                <div className="flex items-center gap-1.5 tabular-nums">
                  <Star className="w-4 h-4 fill-[#C99752] text-[#C99752]" />
                  <span className="font-bold text-[#38251B]">
                    {toLocalDigits(product.rating)}
                  </span>
                  <span>
                    ({toLocalDigits(product.reviewCount + customReviews.length)}{' '}
                    {t({ fa: 'دیدگاه', en: 'reviews' })})
                  </span>
                </div>
              </div>

              <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#38251B] mt-2 leading-snug">
                {t(product.name)}
              </h1>

              <p className="text-sm sm:text-base text-[#70432D] mt-3 leading-relaxed">
                {t(product.shortDesc)}
              </p>

              {/* Price */}
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-[#452514] tabular-nums">
                  {formatPrice(displayPriceToman, displayPriceUsd)}
                </span>
                {product.originalPriceToman && (
                  <span className="text-base text-[#947963] line-through tabular-nums">
                    {formatPrice(product.originalPriceToman, product.originalPriceUsd)}
                  </span>
                )}
              </div>

              {/* Variants */}
              <div className="mt-6">
                <p className="text-xs font-bold text-[#452514] mb-2.5">
                  {t({ fa: 'انتخاب وزن / بسته‌بندی:', en: 'Select Edition / Weight:' })}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                        activeVariant?.id === variant.id
                          ? 'bg-[#452514] text-[#FFF8F0] border-[#452514]'
                          : 'bg-[#F7EBDD] text-[#38251B] border-[#EBD3B8] hover:border-[#C99752]'
                      }`}
                    >
                      {t(variant.label)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & CTA Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-[#EBD3B8] rounded-xl bg-[#F7EBDD] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 rounded-s-xl cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold tabular-nums">
                    {toLocalDigits(quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 rounded-e-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`btn-gold-shimmer flex-1 min-w-[180px] h-12 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    justAdded
                      ? 'bg-[#452514] text-[#FFF8F0]'
                      : 'bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{t(UI_TEXT.common.addedToCart)}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{t(UI_TEXT.common.addToCart)}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={t(UI_TEXT.common.wishlistAdd)}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#C99752]/15 border-[#C99752] text-[#C99752]'
                      : 'bg-[#F7EBDD] border-[#EBD3B8] text-[#452514] hover:border-[#C99752]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-[#C99752]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Delivery Promises */}
            <div className="pt-5 border-t border-[#EBD3B8] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#70432D]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C99752] shrink-0" />
                <span>{t({ fa: 'ارسال خنک و سریع', en: 'Chilled Express Shipping' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#C99752] shrink-0" />
                <span>{t({ fa: 'کارت هدیه رایگان', en: 'Complimentary Gift Card' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C99752] shrink-0" />
                <span>{t({ fa: 'ضمانت تازگی و اصالت', en: 'Freshness Guaranteed' })}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Below Fold Details Tabs */}
        <div className="mt-10 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 border-b border-[#EBD3B8] pb-4 mb-6">
            {[
              { key: 'desc', label: { fa: 'توضیحات محصول', en: 'Description' } },
              { key: 'specs', label: { fa: 'ترکیبات و مشخصات', en: 'Ingredients & Specs' } },
              {
                key: 'reviews',
                label: {
                  fa: `نظرات مشتریان (${toLocalDigits(allReviews.length)})`,
                  en: `Reviews (${allReviews.length})`,
                },
              },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#452514] text-[#FFF8F0]'
                    : 'bg-[#F7EBDD] text-[#452514] hover:bg-[#EBD3B8]'
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>

          {activeTab === 'desc' && (
            <div className="max-w-3xl space-y-4 text-sm sm:text-base text-[#38251B] leading-relaxed">
              <p>{t(product.fullDesc)}</p>
              <p className="text-xs sm:text-sm text-[#70432D]">
                {t({
                  fa: 'تمامی محصولات ولورا بدون مواد نگهدارنده شیمیایی و در بسته‌بندی‌های محافظ رطوبت و دما تهیه و ارسال می‌شوند.',
                  en: 'Prepared without artificial preservatives and packed in humidity-controlled boutique boxes for optimal aroma.',
                })}
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-bold text-[#452514] mb-2">
                  {t({ fa: 'ترکیبات خالص', en: 'Pure Ingredients' })}
                </h3>
                <p className="text-sm text-[#70432D] leading-relaxed">
                  {t(product.ingredients)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#452514] mb-3">
                  {t({ fa: 'مشخصات فنی و نگهداری', en: 'Specifications' })}
                </h3>
                <dl className="divide-y divide-[#EBD3B8]">
                  {product.specs.map((spec, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-sm">
                      <dt className="text-[#947963]">{t(spec.label)}</dt>
                      <dd className="font-semibold text-[#38251B]">{t(spec.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                {allReviews.length === 0 ? (
                  <p className="text-sm text-[#947963]">
                    {t({
                      fa: 'هنوز دیدگاهی ثبت نشده است. اولین نفر باشید!',
                      en: 'No reviews yet. Be the first to share your tasting notes!',
                    })}
                  </p>
                ) : (
                  allReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#F7EBDD]/60 border border-[#EBD3B8]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-[#38251B]">
                          {t(rev.author)}
                        </span>
                        <span className="text-xs text-[#947963]">{t(rev.date)}</span>
                      </div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#C99752] text-[#C99752]"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-[#70432D] leading-relaxed">
                        {t(rev.comment)}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="lg:col-span-5 bg-[#F7EBDD]/70 border border-[#EBD3B8] rounded-2xl p-5 space-y-4 h-fit"
              >
                <h3 className="text-sm font-bold text-[#38251B]">
                  {t({ fa: 'ثبت دیدگاه شما', en: 'Write a Review' })}
                </h3>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'نام شما', en: 'Your Name' })}
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    className="w-full bg-[#FFF8F0] border border-[#EBD3B8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#C99752]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'امتیاز', en: 'Rating' })}
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= reviewRating
                              ? 'fill-[#C99752] text-[#C99752]'
                              : 'text-[#EBD3B8]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[#70432D] mb-1">
                    {t({ fa: 'نظر شما', en: 'Tasting Notes / Review' })}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full bg-[#FFF8F0] border border-[#EBD3B8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#C99752]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs font-semibold py-2.5 rounded-xl cursor-pointer transition-colors"
                >
                  {t({ fa: 'ارسال دیدگاه', en: 'Submit Review' })}
                </button>
                {reviewSaved && (
                  <p className="text-xs text-[#452514] font-medium">
                    {t({ fa: 'دیدگاه شما با موفقیت ثبت شد.', en: 'Thank you! Review published.' })}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Related Products */}
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-editorial text-2xl font-bold text-[#38251B]">
              {t({ fa: 'محصولات مشابه', en: 'Pairings & Related Treasures' })}
            </h2>
            <Link to="/shop" className="text-xs font-semibold text-[#70432D] hover:text-[#C99752]">
              {t(UI_TEXT.home.viewAll)}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-14">
            <h2 className="font-editorial text-2xl font-bold text-[#38251B] mb-6">
              {t({ fa: 'بازدیدهای اخیر شما', en: 'Recently Viewed' })}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
