import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Lock,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useAccount } from '../context/AccountContext';
import { PRODUCTS } from '../data/products';
import { OrderRecord } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export const CheckoutPage: React.FC = () => {
  const {
    items,
    subtotalToman,
    subtotalUsd,
    discountToman,
    discountUsd,
    shippingToman,
    shippingUsd,
    totalToman,
    totalUsd,
    clearCart,
  } = useCart();
  const { t, formatPrice, toLocalDigits, dir } = useLanguage();
  const { user, recordOrder } = useAccount();
  const navigate = useNavigate();

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'concierge'>(
    'concierge'
  );
  const [form, setForm] = useState({
    fullName: user.isLoggedIn ? user.fullName : '',
    phone: user.isLoggedIn ? user.phone : '',
    email: user.isLoggedIn ? user.email : '',
    province: 'تهران',
    city: 'تهران',
    postalCode: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const extraShippingToman = shippingMethod === 'express' ? 180000 : 0;
  const extraShippingUsd = shippingMethod === 'express' ? 6 : 0;
  const finalShippingToman = shippingToman + extraShippingToman;
  const finalShippingUsd = shippingUsd + extraShippingUsd;
  const grandTotalToman = totalToman + extraShippingToman;
  const grandTotalUsd = totalUsd + extraShippingUsd;

  if (items.length === 0) {
    return (
      <div className="bg-[#F7EBDD] min-h-screen py-16 px-4">
        <div className="max-w-lg mx-auto bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-10 text-center">
          <h1 className="font-editorial text-2xl font-bold text-[#38251B]">
            {t({ fa: 'سبد خرید شما خالی است', en: 'Your bag is empty' })}
          </h1>
          <p className="text-sm text-[#947963] mt-2">
            {t({
              fa: 'برای ادامه تسویه حساب، ابتدا محصولات مورد نظر خود را به سبد خرید اضافه کنید.',
              en: 'Please add items to your shopping bag before proceeding to checkout.',
            })}
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-sm px-6 py-3 rounded-xl"
          >
            {t({ fa: 'بازگشت به فروشگاه', en: 'Return to Shop' })}
          </Link>
        </div>
      </div>
    );
  }

  const validateStep1 = () => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = t({ fa: 'لطفاً نام و نام خانوادگی را وارد کنید.', en: 'Please enter your full name.' });
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      next.phone = t({ fa: 'شماره تماس معتبر نیست.', en: 'Enter a valid phone number.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t({ fa: 'ایمیل معتبر نیست.', en: 'Enter a valid email address.' });
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateStep2 = () => {
    const next: Record<string, string> = {};
    if (!form.province.trim()) {
      next.province = t({ fa: 'استان الزامی است.', en: 'Province / State is required.' });
    }
    if (!form.city.trim()) {
      next.city = t({ fa: 'شهر الزامی است.', en: 'City is required.' });
    }
    if (form.postalCode.trim().length < 5) {
      next.postalCode = t({ fa: 'کد پستی معتبر وارد کنید.', en: 'Enter a valid postal code.' });
    }
    if (form.address.trim().length < 10) {
      next.address = t({ fa: 'لطفاً آدرس کامل را وارد کنید.', en: 'Please enter your complete street address.' });
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3) setStep(4);
  };

  const handleConfirmOrder = () => {
    const orderItems = items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        return {
          productId: product.id,
          name: product.name,
          variantLabel: variant ? variant.label : { fa: 'استاندارد', en: 'Standard' },
          quantity: item.quantity,
          unitPriceToman: variant ? variant.priceToman : product.priceToman,
          unitPriceUsd: variant ? variant.priceUsd : product.priceUsd,
          image: product.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const order: OrderRecord = {
      orderNumber: `VLR-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      items: orderItems,
      subtotalToman,
      subtotalUsd,
      discountToman,
      discountUsd,
      shippingToman: finalShippingToman,
      shippingUsd: finalShippingUsd,
      totalToman: grandTotalToman,
      totalUsd: grandTotalUsd,
      shippingMethod,
      customer: { ...form },
    };

    recordOrder(order);
    clearCart();
    navigate('/order-confirmation');
  };

  const steps = [
    { num: 1, label: { fa: 'اطلاعات مشتری', en: 'Customer' } },
    { num: 2, label: { fa: 'نشانی تحویل', en: 'Address' } },
    { num: 3, label: { fa: 'روش ارسال', en: 'Shipping' } },
    { num: 4, label: { fa: 'درگاه پرداخت', en: 'Payment' } },
  ];

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: { fa: 'سبد خرید', en: 'Cart' }, to: '/cart' },
              { label: { fa: 'تسویه حساب', en: 'Checkout' } },
            ]}
          />
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B] mb-6">
          {t({ fa: 'تسویه حساب و نهایی‌سازی سفارش', en: 'Boutique Checkout' })}
        </h1>

        {/* Multi-step Progress Bar */}
        <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-4 mb-8">
          <div className="grid grid-cols-4 gap-2">
            {steps.map((s) => {
              const active = step === s.num;
              const completed = step > s.num;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => s.num < step && setStep(s.num as 1 | 2 | 3 | 4)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#452514] text-[#FFF8F0]'
                      : completed
                      ? 'bg-[#C99752]/20 text-[#452514] cursor-pointer'
                      : 'text-[#947963]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] tabular-nums ${
                      active
                        ? 'bg-[#D8AE70] text-[#28150E]'
                        : completed
                        ? 'bg-[#C99752] text-[#28150E]'
                        : 'bg-[#EBD3B8] text-[#70432D]'
                    }`}
                  >
                    {completed ? <Check className="w-3 h-3" /> : toLocalDigits(s.num)}
                  </span>
                  <span className="hidden sm:inline truncate">{t(s.label)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Panel */}
          <div className="lg:col-span-8 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-8 shadow-sm">
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: '۱. اطلاعات تماس خریدار', en: '1. Customer Contact Details' })}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                      {t({ fa: 'نام و نام خانوادگی *', en: 'Full Name *' })}
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#8B2E2E] mt-1">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                      {t({ fa: 'شماره موبایل *', en: 'Phone Number *' })}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0912..."
                      className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#8B2E2E] mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                    {t({ fa: 'آدرس ایمیل *', en: 'Email Address *' })}
                  </label>
                  <input
                    type="email"
                    dir="ltr"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#8B2E2E] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: '۲. نشانی دقیق تحویل سفارش', en: '2. Delivery Address' })}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                      {t({ fa: 'استان *', en: 'Province / State *' })}
                    </label>
                    <input
                      type="text"
                      value={form.province}
                      onChange={(e) => setForm({ ...form, province: e.target.value })}
                      className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                    />
                    {errors.province && (
                      <p className="text-xs text-[#8B2E2E] mt-1">{errors.province}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                      {t({ fa: 'شهر *', en: 'City *' })}
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                    />
                    {errors.city && (
                      <p className="text-xs text-[#8B2E2E] mt-1">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                      {t({ fa: 'کد پستی *', en: 'Postal Code *' })}
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                    />
                    {errors.postalCode && (
                      <p className="text-xs text-[#8B2E2E] mt-1">{errors.postalCode}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                    {t({ fa: 'آدرس کامل پستی *', en: 'Complete Street Address *' })}
                  </label>
                  <textarea
                    rows={3}
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                  />
                  {errors.address && (
                    <p className="text-xs text-[#8B2E2E] mt-1">{errors.address}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                    {t({ fa: 'یادداشت سفارش / متن کارت هدیه (اختیاری)', en: 'Order Notes / Gift Card Message (Optional)' })}
                  </label>
                  <textarea
                    rows={2}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: '۳. انتخاب شیوه ارسال', en: '3. Select Delivery Method' })}
                </h2>
                {[
                  {
                    id: 'concierge',
                    title: { fa: 'ارسال ویژه خنک ولورا (۲۴ تا ۴۸ ساعت)', en: 'VELORA Chilled Concierge (1–2 Days)' },
                    desc: { fa: 'باکس ایزوله با پک خنک‌کننده و ضمانت کامل سلامت', en: 'Insulated thermal box with temperature protection' },
                    extra: 0,
                  },
                  {
                    id: 'express',
                    title: { fa: 'ارسال فوری VIP همان‌روز (ویژه تهران)', en: 'Same-Day Express Courier (Metro)' },
                    desc: { fa: 'تحویل اختصاصی ظرف ۳ ساعت در بازه انتخابی شما', en: 'Dedicated hand-delivery within 3 hours' },
                    extra: 180000,
                  },
                  {
                    id: 'standard',
                    title: { fa: 'پست پیشتاز بیمه‌شده (سراسر کشور)', en: 'Insured Nationwide Express (2–4 Days)' },
                    desc: { fa: 'ارسال مطمئن به تمامی شهرهای ایران با کد رهگیری', en: 'Tracked courier dispatch to all cities' },
                    extra: 0,
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start justify-between gap-4 p-4 rounded-2xl border cursor-pointer transition-colors ${
                      shippingMethod === opt.id
                        ? 'bg-[#F7EBDD] border-[#C99752]'
                        : 'bg-[#FFF8F0] border-[#EBD3B8] hover:border-[#C99752]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        checked={shippingMethod === opt.id}
                        onChange={() => setShippingMethod(opt.id as typeof shippingMethod)}
                        className="mt-1 accent-[#452514]"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#38251B]">{t(opt.title)}</p>
                        <p className="text-xs text-[#947963] mt-0.5">{t(opt.desc)}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#452514] whitespace-nowrap tabular-nums">
                      {opt.extra === 0
                        ? shippingToman === 0
                          ? t({ fa: 'رایگان', en: 'Free' })
                          : formatPrice(shippingToman, shippingUsd)
                        : `+${formatPrice(opt.extra, 6)}`}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-[#38251B]">
                  {t({ fa: '۴. تایید و اتصال به درگاه پرداخت', en: '4. Payment Gateway Integration' })}
                </h2>
                <div className="p-6 rounded-2xl bg-[#F7EBDD] border border-[#C99752]/50 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#452514]">
                    <CreditCard className="w-5 h-5 text-[#C99752]" />
                    <span className="text-sm font-bold">
                      {t({
                        fa: 'آماده اتصال به درگاه امن پرداخت بانکی',
                        en: 'Secure Payment Gateway Integration Endpoint',
                      })}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#70432D] leading-relaxed">
                    {t({
                      fa: 'این بخش به عنوان جایگاه استاندارد اتصال به درگاه بانکی (شاپرک / زرین‌پال / Stripe) طراحی شده است. در نسخه نمایشی فعلی، با کلیک بر روی «ثبت نهایی سفارش»، سفارش شما بدون دریافت وجه واقعی ثبت و رسید آن صادر می‌شود.',
                      en: 'This storefront uses a clean payment gateway adapter ready for Stripe, Adyen, or Shaparak integration. Clicking Confirm Order below records your order summary without processing real card charges.',
                    })}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[#947963] pt-1">
                    <Lock className="w-3.5 h-3.5 text-[#C99752]" />
                    <span>
                      {t({
                        fa: 'رمزنگاری SSL و عدم ذخیره اطلاعات بانکی',
                        en: 'End-to-end encrypted checkout session',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 pt-5 border-t border-[#EBD3B8] flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                  className="px-5 py-2.5 rounded-xl border border-[#EBD3B8] text-xs font-semibold text-[#452514] hover:border-[#C99752] cursor-pointer"
                >
                  {t({ fa: 'مرحله قبل', en: 'Back' })}
                </button>
              ) : (
                <Link
                  to="/cart"
                  className="text-xs font-semibold text-[#70432D] hover:text-[#452514]"
                >
                  {t({ fa: 'بازگشت به سبد خرید', en: 'Return to Bag' })}
                </Link>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-gold-shimmer bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-xs sm:text-sm font-semibold px-7 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t({ fa: 'ادامه', en: 'Continue' })}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="btn-gold-shimmer bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs sm:text-sm font-bold px-7 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t({ fa: 'ثبت نهایی سفارش', en: 'Confirm & Place Order' })}</span>
                </button>
              )}
            </div>
          </div>

          {/* Sticky Order Summary */}
          <aside className="lg:col-span-4 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 space-y-4 sticky top-28 shadow-sm">
            <h2 className="text-base font-bold text-[#38251B] pb-3 border-b border-[#EBD3B8]">
              {t({ fa: 'اقلام سفارش', en: 'Items in Your Order' })}
            </h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pe-1">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant =
                  product.variants.find((v) => v.id === item.variantId) || product.variants[0];
                const unitToman = variant ? variant.priceToman : product.priceToman;
                const unitUsd = variant ? variant.priceUsd : product.priceUsd;
                return (
                  <div key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EBD3B8] shrink-0">
                      <SafeImage
                        src={product.image}
                        alt={t(product.name)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#38251B] truncate">
                        {t(product.name)}
                      </p>
                      <p className="text-[11px] text-[#947963] tabular-nums">
                        {toLocalDigits(item.quantity)} × {formatPrice(unitToman, unitUsd)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <dl className="pt-4 border-t border-[#EBD3B8] space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-[#70432D]">
                <dt>{t({ fa: 'جمع جزء:', en: 'Subtotal:' })}</dt>
                <dd className="tabular-nums">{formatPrice(subtotalToman, subtotalUsd)}</dd>
              </div>
              {discountToman > 0 && (
                <div className="flex justify-between text-[#70432D]">
                  <dt>{t({ fa: 'تخفیف:', en: 'Discount:' })}</dt>
                  <dd className="tabular-nums">-{formatPrice(discountToman, discountUsd)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#70432D]">
                <dt>{t({ fa: 'هزینه ارسال:', en: 'Shipping:' })}</dt>
                <dd className="tabular-nums">
                  {finalShippingToman === 0
                    ? t({ fa: 'رایگان', en: 'Complimentary' })
                    : formatPrice(finalShippingToman, finalShippingUsd)}
                </dd>
              </div>
              <div className="pt-3 border-t border-[#EBD3B8] flex justify-between font-bold text-[#38251B] text-base">
                <dt>{t({ fa: 'جمع کل:', en: 'Total:' })}</dt>
                <dd className="tabular-nums text-[#452514]">
                  {formatPrice(grandTotalToman, grandTotalUsd)}
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-2 text-[11px] text-[#947963] pt-1">
              <Truck className="w-4 h-4 text-[#C99752] shrink-0" />
              <span>
                {t({
                  fa: 'ارسال با ضمانت حفظ کیفیت تا لحظه تحویل',
                  en: 'Protected temperature-safe delivery guarantee',
                })}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
