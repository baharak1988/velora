import React from 'react';
import { Link } from 'react-router-dom';
import { X, Search, Heart, User, ShoppingBag, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { UI_TEXT } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { lang, setLang, t, dir, toLocalDigits } = useLanguage();
  const { itemCount, openDrawer } = useCart();
  const { wishlistIds } = useWishlist();

  const slideStart = dir === 'rtl' ? '100%' : '-100%';

  const navItems = [
    { to: '/', label: UI_TEXT.nav.home },
    { to: '/shop', label: UI_TEXT.nav.shop },
    { to: '/category/chocolate', label: UI_TEXT.nav.chocolates },
    { to: '/category/coffee', label: UI_TEXT.nav.coffee },
    { to: '/category/souvenirs', label: UI_TEXT.nav.souvenirs },
    { to: '/gifts', label: UI_TEXT.nav.gifts },
    { to: '/about', label: UI_TEXT.nav.about },
    { to: '/journal', label: UI_TEXT.nav.journal },
    { to: '/contact', label: UI_TEXT.nav.contact },
    { to: '/faq', label: UI_TEXT.nav.faq },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#28150E]/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: slideStart }}
            animate={{ x: 0 }}
            exit={{ x: slideStart }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-[85%] max-w-sm bg-[#28150E] text-[#FFF8F0] h-full flex flex-col ${
              dir === 'rtl' ? 'ms-auto border-s' : 'me-auto border-e'
            } border-[#C99752]/30 shadow-2xl`}
          >
            <div className="px-5 py-4 border-b border-[#C99752]/20 flex items-center justify-between">
              <BrandLogo variant="light" size="sm" showTagline={false} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="w-10 h-10 rounded-full hover:bg-[#452514] flex items-center justify-center text-[#EBD3B8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Language & Quick Search */}
            <div className="px-5 py-4 border-b border-[#C99752]/20 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 bg-[#452514] p-1 rounded-lg border border-[#C99752]/30">
                <Globe className="w-3.5 h-3.5 text-[#D8AE70] mx-1" />
                <button
                  type="button"
                  onClick={() => setLang('fa')}
                  className={`px-2.5 py-1 text-xs rounded-md font-semibold cursor-pointer transition-colors ${
                    lang === 'fa' ? 'bg-[#D8AE70] text-[#28150E]' : 'text-[#EBD3B8]'
                  }`}
                >
                  FA
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 text-xs rounded-md font-semibold cursor-pointer transition-colors ${
                    lang === 'en' ? 'bg-[#D8AE70] text-[#28150E]' : 'text-[#EBD3B8]'
                  }`}
                >
                  EN
                </button>
              </div>

              <Link
                to="/search"
                onClick={onClose}
                className="flex items-center gap-1.5 text-xs text-[#EBD3B8] hover:text-[#D8AE70] py-2 px-3 rounded-lg bg-[#452514]/70 border border-[#C99752]/20"
              >
                <Search className="w-4 h-4" />
                <span>{t({ fa: 'جستجو', en: 'Search' })}</span>
              </Link>
            </div>

            {/* Links */}
            <nav className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="block py-2.5 px-3 rounded-xl text-sm font-medium text-[#FFF8F0] hover:bg-[#452514] hover:text-[#D8AE70] transition-colors"
                >
                  {t(item.label)}
                </Link>
              ))}
            </nav>

            {/* Bottom Actions */}
            <div className="p-5 border-t border-[#C99752]/20 grid grid-cols-3 gap-2 bg-[#1E0E09]">
              <Link
                to="/account"
                onClick={onClose}
                className="flex flex-col items-center justify-center py-2.5 rounded-xl bg-[#452514]/60 text-[#EBD3B8] hover:text-[#D8AE70] text-xs gap-1"
              >
                <User className="w-4 h-4" />
                <span>{t({ fa: 'حساب', en: 'Account' })}</span>
              </Link>
              <Link
                to="/wishlist"
                onClick={onClose}
                className="flex flex-col items-center justify-center py-2.5 rounded-xl bg-[#452514]/60 text-[#EBD3B8] hover:text-[#D8AE70] text-xs gap-1"
              >
                <Heart className="w-4 h-4" />
                <span>
                  {t({ fa: 'علاقه', en: 'Saved' })} ({toLocalDigits(wishlistIds.length)})
                </span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
                className="flex flex-col items-center justify-center py-2.5 rounded-xl bg-[#D8AE70] text-[#28150E] font-semibold text-xs gap-1 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {t({ fa: 'سبد', en: 'Bag' })} ({toLocalDigits(itemCount)})
                </span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
