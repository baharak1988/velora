import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Send, Linkedin, Youtube, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { SafeImage } from './SafeImage';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#2E1810] to-[#21100A] text-[#FFF8F0] border-t border-[#C99752]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 items-start pb-10 border-b border-[#C99752]/25">
          {/* Column 1 (Right in RTL): Follow Us + 3 Square Gallery Thumbnails */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#D8AE70]">
              {t({ fa: 'ما را دنبال کنید', en: 'Follow Our Atelier' })}
            </h3>
            <div className="grid grid-cols-3 gap-2 max-w-[210px]">
              {[
                {
                  src: '/src/assets/images/velora_specialty_coffee_1797189793757.jpg',
                  to: '/category/coffee',
                  alt: 'VELORA Coffee',
                },
                {
                  src: '/src/assets/images/velora_luxury_chocolates_1797189793078.jpg',
                  to: '/category/chocolate',
                  alt: 'VELORA Chocolates',
                },
                {
                  src: '/src/assets/images/velora_gift_collection_1797189796384.jpg',
                  to: '/gifts',
                  alt: 'VELORA Gift Boxes',
                },
              ].map((thumb, idx) => (
                <Link
                  key={idx}
                  to={thumb.to}
                  className="aspect-square rounded-xl overflow-hidden border border-[#C99752]/35 hover:border-[#D8AE70] transition-colors block"
                >
                  <SafeImage
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Customer Service */}
          <div className="col-span-1 border-e border-[#C99752]/20 pe-4 lg:col-span-2">
            <h3 className="text-sm font-bold text-[#D8AE70] mb-3.5">
              {t(UI_TEXT.footer.customerService)}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EBD3B8]/85">
              <li>
                <Link to="/contact" className="hover:text-[#D8AE70] transition-colors">
                  {t({ fa: 'پشتیبانی و راهنما', en: 'Support & Concierge' })}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#D8AE70] transition-colors">
                  {t({ fa: 'شرایط و قوانین', en: 'Terms & Guarantees' })}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#D8AE70] transition-colors">
                  {t(UI_TEXT.nav.faq)}
                </Link>
              </li>
              <li>
                <Link to="/account/orders" className="hover:text-[#D8AE70] transition-colors">
                  {t({ fa: 'پیگیری سفارش', en: 'Order Tracking' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="col-span-1 lg:col-span-2 lg:border-e lg:border-[#C99752]/20 lg:pe-4">
            <h3 className="text-sm font-bold text-[#D8AE70] mb-3.5">
              {t(UI_TEXT.footer.quickLinks)}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EBD3B8]/85">
              <li>
                <Link to="/" className="hover:text-[#D8AE70] transition-colors">
                  {t(UI_TEXT.nav.home)}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#D8AE70] transition-colors">
                  {t({ fa: 'محصولات', en: 'Products' })}
                </Link>
              </li>
              <li>
                <Link to="/category/gourmet" className="hover:text-[#D8AE70] transition-colors">
                  {t({ fa: 'خوراکی‌های خاص', en: 'Gourmet Treats' })}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D8AE70] transition-colors">
                  {t(UI_TEXT.nav.about)}
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-[#D8AE70] transition-colors">
                  {t(UI_TEXT.nav.journal)}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D8AE70] transition-colors">
                  {t(UI_TEXT.nav.contact)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#D8AE70]">
              {t(UI_TEXT.newsletter.title)}
            </h3>
            <p className="text-xs text-[#EBD3B8]/80 leading-relaxed">
              {t({
                fa: 'برای دریافت جدیدترین پیشنهادها و تخفیف‌ها در خبرنامه ثبت‌نام کنید.',
                en: 'Receive seasonal collection invitations and exclusive tastings.',
              })}
            </p>
            <form onSubmit={handleSubscribe} className="pt-1">
              <div className="flex items-center bg-[#3B2016] border border-[#C99752]/30 rounded-full p-1 shadow-inner">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder={t({ fa: 'آدرس ایمیل شما...', en: 'Your email address...' })}
                  className="flex-1 bg-transparent px-3.5 py-2 text-xs text-[#FFF8F0] placeholder:text-[#EBD3B8]/55 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-b from-[#DFB87A] to-[#C4904B] hover:brightness-105 text-[#28150E] text-xs font-bold px-5 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap"
                >
                  {t(UI_TEXT.newsletter.button)}
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#D8AE70] mt-1.5 inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {t(UI_TEXT.newsletter.success)}
                </p>
              )}
            </form>
          </div>

          {/* Column 5 (Left in RTL): Stacked VELORA Logo + Social Icons */}
          <div className="col-span-2 lg:col-span-2 flex flex-col items-center justify-center text-center space-y-4">
            <BrandLogo variant="light" size="md" showTagline={true} layout="stacked" />
            <div className="flex items-center gap-2">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: Send, label: 'Telegram', href: 'https://telegram.org' },
                { Icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { Icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-[#C99752]/40 bg-[#3B2016] flex items-center justify-center text-[#D8AE70] hover:bg-[#D8AE70] hover:text-[#28150E] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EBD3B8]/70">
          <div className="flex items-center gap-3">
            <p className="font-serif-brand italic text-base text-[#D8AE70] tracking-wide">
              A Taste of Elegance
            </p>
            <span className="hidden sm:inline-block w-10 h-px bg-[#C99752]/40" />
          </div>
          <p className="text-center leading-relaxed">
            {lang === 'fa' ? (
              <>
                © 2026 ولورا — تمامی حقوق محفوظ است · طراحی شده توسط شرکت{' '}
                <a
                  href="https://webeta.ir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8AE70] hover:underline font-semibold transition-colors"
                >
                  webeta
                </a>
              </>
            ) : (
              <>
                © 2026 VELORA Luxury Boutique. All rights reserved · Designed by{' '}
                <a
                  href="https://webeta.ir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8AE70] hover:underline font-semibold transition-colors"
                >
                  webeta
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};
