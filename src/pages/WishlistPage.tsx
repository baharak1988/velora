import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { t, formatPrice, dir, toLocalDigits } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: { fa: 'لیست علاقه‌مندی‌ها', en: 'Wishlist' } }]} />

        <div className="mt-6 flex items-baseline justify-between mb-8">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B]">
            {t({ fa: 'محصولات مورد علاقه شما', en: 'Your Saved Wishlist' })}
          </h1>
          <span className="text-xs sm:text-sm text-[#70432D] tabular-nums">
            {toLocalDigits(savedProducts.length)} {t({ fa: 'محصول', en: 'items' })}
          </span>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-12 text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F7EBDD] border border-[#C99752]/40 flex items-center justify-center mx-auto mb-4 text-[#C99752]">
              <Heart className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-bold text-[#38251B]">
              {t({ fa: 'لیست علاقه‌مندی‌های شما خالی است', en: 'Your wishlist is empty' })}
            </h2>
            <p className="text-xs sm:text-sm text-[#947963] mt-2">
              {t({
                fa: 'با لمس آیکون قلب روی محصولات، گزینه‌های محبوب خود را اینجا ذخیره کنید.',
                en: 'Tap the heart icon on any creation to save it here for later.',
              })}
            </p>
            <Link
              to="/shop"
              className="btn-gold-shimmer inline-flex items-center gap-2 mt-6 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl"
            >
              <span>{t(UI_TEXT.hero.primaryCta)}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-3.5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <Link
                    to={`/product/${product.slug}`}
                    className="block aspect-[4/3] rounded-xl overflow-hidden bg-[#F7EBDD]"
                  >
                    <SafeImage
                      src={product.image}
                      alt={t(product.name)}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="pt-3.5 px-1">
                    <Link
                      to={`/product/${product.slug}`}
                      className="text-sm sm:text-base font-bold text-[#38251B] hover:text-[#70432D] line-clamp-1"
                    >
                      {t(product.name)}
                    </Link>
                    <p className="text-sm font-bold text-[#452514] mt-1.5 tabular-nums">
                      {formatPrice(product.priceToman, product.priceUsd)}
                    </p>
                  </div>
                </div>

                <div className="pt-4 px-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, product.variants[0]?.id, 1, true)}
                    className="btn-gold-shimmer flex-1 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.common.addToCart)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={t(UI_TEXT.common.wishlistRemove)}
                    className="w-10 h-10 rounded-xl border border-[#EBD3B8] hover:border-[#8B2E2E] text-[#947963] hover:text-[#8B2E2E] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
