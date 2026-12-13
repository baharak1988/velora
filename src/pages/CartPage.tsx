import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowLeft,
  ArrowRight,
  Truck,
  Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS } from '../data/products';
import { UI_TEXT } from '../data/translations';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export const CartPage: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotalToman,
    subtotalUsd,
    discountToman,
    discountUsd,
    shippingToman,
    shippingUsd,
    totalToman,
    totalUsd,
    discountCode,
    discountPercent,
    applyDiscountCode,
    clearDiscountCode,
  } = useCart();
  const { t, formatPrice, toLocalDigits, dir, lang } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const [codeInput, setCodeInput] = useState(discountCode);
  const [codeMsg, setCodeMsg] = useState<'none' | 'valid' | 'invalid'>('none');

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyDiscountCode(codeInput);
    setCodeMsg(res.valid ? 'valid' : 'invalid');
  };

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: { fa: 'سبد خرید', en: 'Shopping Bag' } }]} />
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B] mb-8">
          {t({ fa: 'سبد خرید شما', en: 'Your Shopping Bag' })}
        </h1>

        {items.length === 0 ? (
          <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-12 text-center max-w-2xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-[#F7EBDD] border border-[#C99752]/40 flex items-center justify-center mx-auto mb-5 text-[#C99752]">
              <ShoppingBag className="w-9 h-9" strokeWidth={1.4} />
            </div>
            <h2 className="text-xl font-bold text-[#38251B]">
              {t({ fa: 'سبد خرید شما در حال حاضر خالی است', en: 'Your shopping bag is empty' })}
            </h2>
            <p className="text-sm text-[#947963] mt-2 max-w-md mx-auto leading-relaxed">
              {t({
                fa: 'به فروشگاه ولورا سر بزنید و از میان شکلات‌های دست‌ساز، قهوه‌های خاص و پک‌های هدیه انتخاب کنید.',
                en: 'Browse our artisanal chocolates, micro-lot coffees, and luxury keepsakes to begin your order.',
              })}
            </p>
            <Link
              to="/shop"
              className="btn-gold-shimmer inline-flex items-center gap-2 mt-7 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-sm px-7 py-3 rounded-xl transition-colors"
            >
              <span>{t(UI_TEXT.hero.primaryCta)}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant =
                  product.variants.find((v) => v.id === item.variantId) || product.variants[0];
                const unitToman = variant ? variant.priceToman : product.priceToman;
                const unitUsd = variant ? variant.priceUsd : product.priceUsd;

                return (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="w-24 h-24 rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EBD3B8] shrink-0"
                    >
                      <SafeImage
                        src={product.image}
                        alt={t(product.name)}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${product.slug}`}
                        className="text-base font-bold text-[#38251B] hover:text-[#70432D] transition-colors"
                      >
                        {t(product.name)}
                      </Link>
                      {variant && (
                        <p className="text-xs text-[#947963] mt-1">{t(variant.label)}</p>
                      )}
                      <p className="text-xs font-semibold text-[#70432D] mt-1.5 tabular-nums">
                        {formatPrice(unitToman, unitUsd)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EBD3B8]/60">
                      <div className="inline-flex items-center border border-[#EBD3B8] rounded-xl bg-[#F7EBDD]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.variantId, item.quantity - 1)
                          }
                          aria-label="Decrease"
                          className="w-9 h-9 flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 rounded-s-xl cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold tabular-nums">
                          {toLocalDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.variantId, item.quantity + 1)
                          }
                          aria-label="Increase"
                          className="w-9 h-9 flex items-center justify-center text-[#452514] hover:bg-[#EBD3B8]/60 rounded-e-xl cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-end min-w-[110px]">
                        <p className="text-sm sm:text-base font-bold text-[#452514] tabular-nums">
                          {formatPrice(unitToman * item.quantity, unitUsd * item.quantity)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        aria-label={t({ fa: 'حذف محصول', en: 'Remove item' })}
                        className="p-2 rounded-lg text-[#947963] hover:text-[#8B2E2E] hover:bg-[#F7EBDD] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#70432D] hover:text-[#452514]"
                >
                  <span>{t(UI_TEXT.common.continueShopping)}</span>
                </Link>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 space-y-5 sticky top-28 shadow-sm">
              <h2 className="text-lg font-bold text-[#38251B] pb-3 border-b border-[#EBD3B8]">
                {t({ fa: 'خلاصه سفارش', en: 'Order Summary' })}
              </h2>

              {/* Discount Code Form */}
              <form onSubmit={handleApplyCode} className="space-y-2">
                <label className="text-xs font-medium text-[#70432D] flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#C99752]" />
                  <span>
                    {t({ fa: 'کد تخفیف (نمونه: VELORA10)', en: 'Promo Code (Try VELORA10)' })}
                  </span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      setCodeMsg('none');
                    }}
                    placeholder="VELORA10"
                    className="flex-1 bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2 text-xs text-[#38251B] focus:outline-none focus:border-[#C99752]"
                  />
                  <button
                    type="submit"
                    className="bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors"
                  >
                    {t({ fa: 'اعمال', en: 'Apply' })}
                  </button>
                </div>
                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-xs text-[#452514] bg-[#C99752]/15 px-3 py-1.5 rounded-lg">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Check className="w-3.5 h-3.5 text-[#C99752]" />
                      {lang === 'fa'
                        ? `کد ${discountCode} (${toLocalDigits(discountPercent)}٪ تخفیف)`
                        : `${discountCode} (${discountPercent}% off)`}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearDiscountCode();
                        setCodeInput('');
                        setCodeMsg('none');
                      }}
                      className="text-[11px] underline cursor-pointer"
                    >
                      {t({ fa: 'حذف', en: 'Remove' })}
                    </button>
                  </div>
                )}
                {codeMsg === 'invalid' && (
                  <p className="text-[11px] text-[#8B2E2E]">
                    {t({
                      fa: 'کد تخفیف معتبر نیست. کدهای VELORA10 یا ELEGANCE15 را امتحان کنید.',
                      en: 'Invalid code. Try VELORA10 or ELEGANCE15.',
                    })}
                  </p>
                )}
              </form>

              <dl className="space-y-3 text-sm pt-2 border-t border-[#EBD3B8]">
                <div className="flex justify-between">
                  <dt className="text-[#947963]">{t({ fa: 'جمع محصولات:', en: 'Subtotal:' })}</dt>
                  <dd className="font-semibold text-[#38251B] tabular-nums">
                    {formatPrice(subtotalToman, subtotalUsd)}
                  </dd>
                </div>
                {discountToman > 0 && (
                  <div className="flex justify-between text-[#70432D]">
                    <dt>{t({ fa: 'تخفیف:', en: 'Discount:' })}</dt>
                    <dd className="font-semibold tabular-nums">
                      -{formatPrice(discountToman, discountUsd)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#947963]">{t({ fa: 'هزینه ارسال:', en: 'Shipping:' })}</dt>
                  <dd className="font-semibold text-[#38251B] tabular-nums">
                    {shippingToman === 0
                      ? t({ fa: 'رایگان', en: 'Complimentary' })
                      : formatPrice(shippingToman, shippingUsd)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#EBD3B8] flex justify-between items-baseline">
                  <dt className="font-bold text-[#38251B]">
                    {t({ fa: 'مبلغ نهایی:', en: 'Final Total:' })}
                  </dt>
                  <dd className="text-lg font-bold text-[#452514] tabular-nums">
                    {formatPrice(totalToman, totalUsd)}
                  </dd>
                </div>
              </dl>

              <Link
                to="/checkout"
                className="btn-gold-shimmer w-full py-3.5 px-6 rounded-xl bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t(UI_TEXT.common.proceedCheckout)}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-2 text-xs text-[#947963] pt-1">
                <Truck className="w-4 h-4 text-[#C99752] shrink-0" />
                <span>{t(UI_TEXT.common.freeShippingNote)}</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
