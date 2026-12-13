import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import { useAccount } from '../context/AccountContext';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from '../components/SafeImage';

export const OrderConfirmationPage: React.FC = () => {
  const { lastOrder, orders } = useAccount();
  const { t, formatPrice, toLocalDigits, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const order = lastOrder || orders[0];

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-12 sm:py-16 px-4">
      <div className="max-w-3xl mx-auto bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="text-center pb-8 border-b border-[#EBD3B8]">
          <div className="w-16 h-16 rounded-full bg-[#C99752]/20 border border-[#C99752] flex items-center justify-center mx-auto mb-4 text-[#452514]">
            <CheckCircle2 className="w-8 h-8 text-[#C99752]" strokeWidth={1.8} />
          </div>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#38251B]">
            {t({ fa: 'سفارش شما با موفقیت ثبت شد!', en: 'Thank You! Order Confirmed' })}
          </h1>
          <p className="text-sm text-[#70432D] mt-2">
            {t({
              fa: 'کارگاه ولورا هم‌اکنون در حال آماده‌سازی و بسته‌بندی هدیه شماست.',
              en: 'Our atelier is carefully preparing and ribboning your VELORA parcel.',
            })}
          </p>
          {order && (
            <div className="mt-4 inline-flex items-center gap-2 bg-[#F7EBDD] border border-[#EBD3B8] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-[#452514] tabular-nums">
              <span>{t({ fa: 'شماره سفارش:', en: 'Order Number:' })}</span>
              <span dir="ltr">{order.orderNumber}</span>
            </div>
          )}
        </div>

        {order && (
          <div className="py-8 space-y-6">
            <div>
              <h2 className="text-sm font-bold text-[#38251B] flex items-center gap-2 mb-4">
                <Package className="w-4 h-4 text-[#C99752]" />
                <span>{t({ fa: 'خلاصه اقلام سفارش', en: 'Order Summary' })}</span>
              </h2>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-2xl p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF8F0] border border-[#EBD3B8] shrink-0">
                        <SafeImage
                          src={item.image}
                          alt={t(item.name)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#38251B]">{t(item.name)}</p>
                        <p className="text-xs text-[#947963]">
                          {t(item.variantLabel)} · {toLocalDigits(item.quantity)}×
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#452514] tabular-nums">
                      {formatPrice(
                        item.unitPriceToman * item.quantity,
                        item.unitPriceUsd * item.quantity
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EBD3B8]">
              <div className="bg-[#F7EBDD]/50 border border-[#EBD3B8] rounded-2xl p-4">
                <h3 className="text-xs font-bold text-[#452514] flex items-center gap-1.5 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C99752]" />
                  <span>{t({ fa: 'اطلاعات تحویل', en: 'Delivery Details' })}</span>
                </h3>
                <p className="text-xs text-[#38251B] font-semibold">{order.customer.fullName}</p>
                <p className="text-xs text-[#70432D] mt-1">
                  {order.customer.province}، {order.customer.city} — {order.customer.address}
                </p>
                <p className="text-xs text-[#947963] mt-1 tabular-nums" dir="ltr">
                  {order.customer.phone}
                </p>
              </div>

              <div className="bg-[#F7EBDD]/50 border border-[#EBD3B8] rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#947963]">{t({ fa: 'جمع محصولات:', en: 'Subtotal:' })}</span>
                  <span className="font-semibold tabular-nums">
                    {formatPrice(order.subtotalToman, order.subtotalUsd)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#947963]">{t({ fa: 'ارسال:', en: 'Shipping:' })}</span>
                  <span className="font-semibold tabular-nums">
                    {order.shippingToman === 0
                      ? t({ fa: 'رایگان', en: 'Complimentary' })
                      : formatPrice(order.shippingToman, order.shippingUsd)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#EBD3B8] flex justify-between text-sm font-bold text-[#452514]">
                  <span>{t({ fa: 'مبلغ کل:', en: 'Total Paid:' })}</span>
                  <span className="tabular-nums">{formatPrice(order.totalToman, order.totalUsd)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/shop"
            className="btn-gold-shimmer inline-flex items-center gap-2 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] font-semibold text-sm px-7 py-3 rounded-xl transition-colors"
          >
            <span>{t({ fa: 'ادامه خرید از فروشگاه', en: 'Continue Shopping' })}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-2 border border-[#452514] text-[#452514] hover:bg-[#452514] hover:text-[#FFF8F0] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            <span>{t({ fa: 'مشاهده سوابق سفارش', en: 'View Order History' })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
