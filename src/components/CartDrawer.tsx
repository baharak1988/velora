import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { SafeImage } from './SafeImage';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    subtotalToman,
    subtotalUsd,
    freeShippingThresholdToman,
    freeShippingThresholdUsd,
  } = useCart();
  const { t, formatPrice, toLocalDigits, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const progress =
    lang === 'fa'
      ? Math.min(100, Math.round((subtotalToman / freeShippingThresholdToman) * 100))
      : Math.min(100, Math.round((subtotalUsd / freeShippingThresholdUsd) * 100));

  const slideStart = dir === 'rtl' ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#28150E]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: slideStart }}
            animate={{ x: 0 }}
            exit={{ x: slideStart }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full max-w-md bg-[#FFF8F0] text-[#38251B] h-full shadow-2xl flex flex-col ${
              dir === 'rtl' ? 'mr-auto border-r' : 'ml-auto border-l'
            } border-[#EBD3B8]`}
            aria-label={t({ fa: 'سبد خرید', en: 'Shopping Bag' })}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#EBD3B8] flex items-center justify-between bg-[#F7EBDD]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#70432D]" />
                <h2 className="text-base font-bold text-[#38251B]">
                  {t({ fa: 'سبد خرید شما', en: 'Your Shopping Bag' })}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t({ fa: 'بستن', en: 'Close' })}
                className="w-9 h-9 rounded-full hover:bg-[#EBD3B8]/60 flex items-center justify-center text-[#452514] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free shipping bar */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#FFF8F0] border-b border-[#EBD3B8]/70">
                <p className="text-xs text-[#70432D] mb-2">
                  {progress >= 100
                    ? t({
                        fa: 'سفارش شما مشمول ارسال رایگان ویژه شد!',
                        en: 'Your order qualifies for complimentary express delivery!',
                      })
                    : t(UI_TEXT.common.freeShippingNote)}
                </p>
                <div className="h-1.5 w-full rounded-full bg-[#EBD3B8] overflow-hidden">
                  <div
                    className="h-full bg-[#C99752] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F7EBDD] border border-[#EBD3B8] flex items-center justify-center mb-4 text-[#C99752]">
                    <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <p className="text-base font-semibold text-[#38251B]">
                    {t({ fa: 'سبد خرید شما خالی است', en: 'Your shopping bag is empty' })}
                  </p>
                  <p className="text-xs text-[#947963] mt-1 max-w-xs">
                    {t({
                      fa: 'شکلات‌های دست‌ساز، قهوه‌های خاص و پک‌های هدیه ولورا را کشف کنید.',
                      en: 'Explore our handcrafted chocolates, specialty coffee, and luxury gifts.',
                    })}
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-xs px-6 py-2.5 rounded-xl transition-colors"
                  >
                    {t(UI_TEXT.hero.primaryCta)}
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const variant =
                    product.variants.find((v) => v.id === item.variantId) || product.variants[0];
                  const unitToman = variant ? variant.priceToman : product.priceToman;
                  const unitUsd = variant ? variant.priceUsd : product.priceUsd;

                  return (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex gap-3.5 pb-4 border-b border-[#EBD3B8]/60"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeDrawer}
                        className="w-20 h-20 rounded-xl overflow-hidden bg-[#F7EBDD] shrink-0 border border-[#EBD3B8]"
                      >
                        <SafeImage
                          src={product.image}
                          alt={t(product.name)}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={closeDrawer}
                              className="text-sm font-semibold text-[#38251B] hover:text-[#70432D] line-clamp-1"
                            >
                              {t(product.name)}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.variantId)}
                              aria-label={t({ fa: 'حذف', en: 'Remove' })}
                              className="text-[#947963] hover:text-[#8B2E2E] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {variant && (
                            <p className="text-[11px] text-[#947963] mt-0.5">
                              {t(variant.label)}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-[#EBD3B8] rounded-lg bg-[#F7EBDD]/60">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variantId, item.quantity - 1)
                              }
                              aria-label="Decrease"
                              className="w-7 h-7 flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums">
                              {toLocalDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.variantId, item.quantity + 1)
                              }
                              aria-label="Increase"
                              className="w-7 h-7 flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-xs sm:text-sm font-bold text-[#452514] tabular-nums">
                            {formatPrice(unitToman * item.quantity, unitUsd * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#EBD3B8] bg-[#F7EBDD] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#70432D] font-medium">
                    {t({ fa: 'جمع جزء:', en: 'Subtotal:' })}
                  </span>
                  <span className="text-base font-bold text-[#38251B] tabular-nums">
                    {formatPrice(subtotalToman, subtotalUsd)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="py-2.5 px-4 rounded-xl border border-[#452514] text-[#452514] hover:bg-[#452514] hover:text-[#FFF8F0] text-xs font-semibold text-center transition-colors"
                  >
                    {t(UI_TEXT.common.viewCart)}
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    className="btn-gold-shimmer py-2.5 px-4 rounded-xl bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{t({ fa: 'تسویه حساب', en: 'Checkout' })}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
