import React from 'react';
import { Truck, ShieldCheck, Headphones, Gem } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TrustStrip: React.FC = () => {
  const { t } = useLanguage();

  const items = [
    {
      Icon: Gem,
      title: { fa: 'پرداخت امن', en: 'Protected Payment' },
      desc: { fa: 'و مطمئن', en: '& Secure Checkout' },
    },
    {
      Icon: Headphones,
      title: { fa: 'پشتیبانی حرفه‌ای', en: 'Concierge Care' },
      desc: { fa: '۲۴ ساعته', en: '24/7 Assistance' },
    },
    {
      Icon: ShieldCheck,
      title: { fa: 'کیفیت بی‌نظیر', en: 'Artisan Quality' },
      desc: { fa: 'تضمین اصالت کالا', en: 'Freshness Guaranteed' },
    },
    {
      Icon: Truck,
      title: { fa: 'ارسال سریع و مطمئن', en: 'Express Delivery' },
      desc: { fa: 'به سراسر کشور', en: 'Chilled & Nationwide' },
    },
  ];

  return (
    <section className="relative bg-[#F7EBDD] border-t border-[#EBD3B8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#C99752]/25">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center px-4 py-4 sm:py-2 group"
            >
              <item.Icon
                className="w-7 h-7 text-[#452514] mb-2.5 group-hover:text-[#C99752] transition-colors"
                strokeWidth={1.4}
              />
              <h3 className="text-sm font-bold text-[#38251B]">{t(item.title)}</h3>
              <p className="text-xs text-[#70432D] mt-0.5">{t(item.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
