import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface MegaMenuProps {
  activeMenu: 'shop' | 'gifts' | null;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ activeMenu, onClose }) => {
  const { t, formatPrice, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const featured =
    activeMenu === 'gifts'
      ? PRODUCTS.filter((p) => p.category === 'gifts' || p.occasionTags?.length).slice(0, 2)
      : PRODUCTS.filter((p) => p.featured).slice(0, 2);

  return (
    <AnimatePresence>
      {activeMenu && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onMouseLeave={onClose}
          className="hidden lg:block absolute inset-x-0 top-full bg-[#FFF8F0] text-[#38251B] border-b border-[#C99752]/40 shadow-2xl z-40"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-12 gap-8">
            {/* Column 1: Categories / Occasions */}
            <div className="col-span-4 border-e border-[#EBD3B8] pe-6">
              <p className="text-xs font-semibold text-[#947963] mb-4">
                {activeMenu === 'gifts'
                  ? t({ fa: 'مجموعه‌های هدیه ولورا', en: 'Curated Gifting Collections' })
                  : t({ fa: 'دسته‌بندی محصولات', en: 'Browse Categories' })}
              </p>

              {activeMenu === 'gifts' ? (
                <ul className="space-y-2.5">
                  {[
                    { to: '/gifts', label: { fa: 'همه پک‌های هدیه', en: 'All Luxury Gift Boxes' } },
                    { to: '/gifts?occasion=corporate', label: { fa: 'هدایای سازمانی و تشریفاتی', en: 'Corporate & Executive Gifts' } },
                    { to: '/gifts?type=personalized', label: { fa: 'هدایای شخصی‌سازی‌شده', en: 'Personalized Gift Boxes' } },
                    { to: '/gifts?type=seasonal', label: { fa: 'کالکشن‌های فصلی', en: 'Seasonal Collections' } },
                    { to: '/category/souvenirs', label: { fa: 'پک‌های سوغاتی ایرانی', en: 'Persian Heritage Keepsakes' } },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="flex items-center justify-between text-sm font-medium text-[#38251B] hover:text-[#C99752] py-1 transition-colors"
                      >
                        <span>{t(item.label)}</span>
                        <ArrowIcon className="w-3.5 h-3.5 opacity-60" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-2.5">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/category/${cat.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between text-sm font-medium text-[#38251B] hover:text-[#C99752] py-1 transition-colors"
                      >
                        <span>{t(cat.name)}</span>
                        <span className="text-xs text-[#947963]">{t(cat.shortTagline)}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="pt-2 border-t border-[#EBD3B8]/70">
                    <Link
                      to="/shop"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70432D] hover:text-[#C99752]"
                    >
                      <span>{t({ fa: 'مشاهده کامل فروشگاه', en: 'View Complete Catalog' })}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                </ul>
              )}
            </div>

            {/* Column 2: Featured Products */}
            <div className="col-span-5">
              <p className="text-xs font-semibold text-[#947963] mb-4">
                {t({ fa: 'محصولات منتخب', en: 'Featured Selections' })}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {featured.map((prod) => (
                  <Link
                    key={prod.id}
                    to={`/product/${prod.slug}`}
                    onClick={onClose}
                    className="group bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl p-2.5 hover:border-[#C99752] transition-colors"
                  >
                    <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2.5 bg-[#EBD3B8]/40">
                      <SafeImage
                        src={prod.image}
                        alt={t(prod.name)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-xs font-semibold text-[#38251B] line-clamp-1">
                      {t(prod.name)}
                    </h4>
                    <p className="text-xs font-bold text-[#70432D] mt-1 tabular-nums">
                      {formatPrice(prod.priceToman, prod.priceUsd)}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 3: Promo Showcase */}
            <div className="col-span-3">
              <Link
                to={activeMenu === 'gifts' ? '/gifts' : '/category/chocolate'}
                onClick={onClose}
                className="group relative block h-full min-h-[200px] rounded-2xl overflow-hidden bg-[#28150E] border border-[#C99752]/40"
              >
                <SafeImage
                  src={
                    activeMenu === 'gifts'
                      ? '/src/assets/images/velora_gift_collection_1797189796384.jpg'
                      : '/src/assets/images/velora_hero_showcase_1797189793063.jpg'
                  }
                  alt="VELORA Showcase"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#28150E]/90 via-[#28150E]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-xs text-[#D8AE70] font-medium">
                    {activeMenu === 'gifts'
                      ? t({ fa: 'تشریفات هدیه‌دادن', en: 'VELORA Concierge' })
                      : t({ fa: 'کالکشن ویژه فصل', en: 'Seasonal Curation' })}
                  </p>
                  <p className="text-sm font-bold text-[#FFF8F0] mt-0.5">
                    {activeMenu === 'gifts'
                      ? t({ fa: 'پک‌های هدیه با مهر طلایی', en: 'Wax-Sealed Gift Boxes' })
                      : t({ fa: 'شکلات دست‌ساز و قهوه تخصصی', en: 'Atelier Chocolate & Roast' })}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
