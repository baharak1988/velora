import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

export const GiftBanner: React.FC = () => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-[#28150E] border border-[#C99752]/40 shadow-xl min-h-[240px] sm:min-h-[290px] flex items-center">
          <SafeImage
            src="/src/assets/images/velora_gift_collection_1797189796384.jpg"
            alt={t({ fa: 'هدیه‌ای خاص برای عزیزان خاص', en: 'An Extraordinary Gift' })}
            className={`absolute inset-0 w-full h-full object-cover ${
              dir === 'rtl' ? 'object-left' : 'object-right scale-x-[-1]'
            } opacity-90`}
          />
          <div
            className={`absolute inset-0 ${
              dir === 'rtl'
                ? 'bg-gradient-to-l from-[#28150E]/95 via-[#28150E]/75 to-transparent'
                : 'bg-gradient-to-r from-[#28150E]/95 via-[#28150E]/75 to-transparent'
            }`}
          />

          <div className="relative z-10 max-w-lg p-7 sm:p-11 ms-auto me-auto sm:ms-0 sm:me-0">
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FFF8F0] leading-snug">
              {t({
                fa: 'هدیه‌ای خاص برای عزیزان خاص',
                en: 'An Extraordinary Gift for Someone Special',
              })}
            </h2>
            <p className="text-xs sm:text-sm text-[#EBD3B8] mt-2.5 leading-relaxed">
              {t({
                fa: 'با بسته‌بندی لوکس و طراحی منحصربه‌فرد',
                en: 'Wrapped in signature VELORA luxury boxes & champagne satin.',
              })}
            </p>
            <Link
              to="/gifts"
              className="btn-gold-shimmer inline-flex items-center gap-2 mt-5 bg-gradient-to-b from-[#DFB87A] to-[#C4904B] hover:brightness-105 text-[#28150E] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all whitespace-nowrap shadow"
            >
              <span>{t({ fa: 'مشاهده پک‌های هدیه', en: 'Explore Gift Boxes' })}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
