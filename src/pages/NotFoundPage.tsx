import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from '../components/BrandLogo';

export const NotFoundPage: React.FC = () => {
  const { t, dir, toLocalDigits } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="relative bg-[#F7EBDD] min-h-[75vh] flex items-center justify-center px-4 py-16 overflow-hidden">
      {/* Subtle cocoa-inspired decorative curve */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#28150E]/15 to-transparent" />

      <div className="relative z-10 max-w-xl w-full bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-8 sm:p-14 text-center shadow-sm">
        <div className="flex justify-center mb-6">
          <BrandLogo variant="dark" size="md" showTagline={true} />
        </div>

        <p className="font-serif-brand text-7xl sm:text-8xl font-bold text-[#C99752] leading-none tabular-nums">
          {toLocalDigits(404)}
        </p>

        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#38251B] mt-4">
          {t({ fa: 'صفحه مورد نظر پیدا نشد!', en: 'Page Not Found' })}
        </h1>

        <p className="text-sm text-[#947963] mt-3 max-w-md mx-auto leading-relaxed">
          {t({
            fa: 'متأسفیم، صفحه‌ای که به دنبال آن بودید جابه‌جا شده یا در دسترس نیست. می‌توانید به صفحه اصلی یا فروشگاه ولورا بازگردید.',
            en: 'We could not find the page you were looking for. Return to the VELORA homepage or explore our boutique collection.',
          })}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-gold-shimmer inline-flex items-center gap-2 bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-semibold text-sm px-7 py-3 rounded-xl transition-colors"
          >
            <span>{t({ fa: 'بازگشت به صفحه اصلی', en: 'Back to Homepage' })}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border border-[#EBD3B8] hover:border-[#C99752] text-[#452514] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            <span>{t({ fa: 'مشاهده محصولات', en: 'Browse Shop' })}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
