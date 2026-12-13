import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { UI_TEXT } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { MegaMenu } from './MegaMenu';
import { MobileMenu } from './MobileMenu';

export const Header: React.FC = () => {
  const { lang, setLang, t, toLocalDigits } = useLanguage();
  const { itemCount, openDrawer } = useCart();
  const { wishlistIds } = useWishlist();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [megaMenu, setMegaMenu] = useState<'shop' | 'gifts' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  // On homepage unscrolled, header floats cleanly over the warm champagne/espresso hero
  const useLightHeroHeader = isHome && !scrolled && !megaMenu;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      useLightHeroHeader
        ? isActive
          ? 'text-[#D8AE70] after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#D8AE70]'
          : 'text-[#FFF8F0]/95 hover:text-[#D8AE70]'
        : isActive
        ? 'text-[#D8AE70] after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#D8AE70]'
        : 'text-[#FFF8F0]/90 hover:text-[#D8AE70]'
    }`;

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0'
      } z-40 w-full transition-all duration-300`}
      onMouseLeave={() => setMegaMenu(null)}
    >
      <div
        className={`transition-all duration-300 ${
          useLightHeroHeader
            ? 'bg-gradient-to-b from-[#28150E]/85 via-[#28150E]/55 to-transparent'
            : 'bg-[#28150E]/96 backdrop-blur-md border-b border-[#C99752]/25 shadow-lg'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          {/* Right Zone (RTL): Hamburger + Language Pill + Logo */}
          <div
            onMouseEnter={() => setMegaMenu(null)}
            className="flex items-center gap-3 shrink-0"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t({ fa: 'منو', en: 'Open Menu' })}
              className="lg:hidden w-10 h-10 rounded-xl border border-[#C99752]/35 flex items-center justify-center text-[#D8AE70] hover:bg-[#452514] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* FA | EN Switcher matching reference top corner */}
            <div
              className="hidden sm:inline-flex items-center bg-[#28150E]/75 border border-[#C99752]/40 rounded-lg p-0.5"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang('fa')}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'fa'
                    ? 'bg-[#D8AE70] text-[#28150E]'
                    : 'text-[#EBD3B8] hover:text-[#FFF8F0]'
                }`}
              >
                FA
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[#D8AE70] text-[#28150E]'
                    : 'text-[#EBD3B8] hover:text-[#FFF8F0]'
                }`}
              >
                EN
              </button>
            </div>

            <div className="hidden sm:block h-7 w-px bg-[#C99752]/25 mx-1" />

            <BrandLogo variant="light" size="sm" showTagline={true} layout="stacked" />
          </div>

          {/* Center Navigation Links (Desktop) — exact reference order + Journal */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onMouseEnter={() => setMegaMenu(null)}
            >
              {t(UI_TEXT.nav.home)}
            </NavLink>

            <div
              onMouseEnter={() => setMegaMenu('shop')}
              className="relative flex items-center"
            >
              <NavLink to="/shop" className={navLinkClass}>
                <span className="inline-flex items-center gap-1">
                  <span>{t({ fa: 'محصولات', en: 'Shop' })}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                </span>
              </NavLink>
            </div>

            <div
              onMouseEnter={() => setMegaMenu('gifts')}
              className="relative flex items-center"
            >
              <NavLink to="/gifts" className={navLinkClass}>
                <span className="inline-flex items-center gap-1">
                  <span>{t({ fa: 'سوغات و هدایا', en: 'Souvenirs & Gifts' })}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                </span>
              </NavLink>
            </div>

            <NavLink
              to="/about"
              className={navLinkClass}
              onMouseEnter={() => setMegaMenu(null)}
            >
              {t(UI_TEXT.nav.about)}
            </NavLink>

            <NavLink
              to="/journal"
              className={navLinkClass}
              onMouseEnter={() => setMegaMenu(null)}
            >
              {t(UI_TEXT.nav.journal)}
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkClass}
              onMouseEnter={() => setMegaMenu(null)}
            >
              {t(UI_TEXT.nav.contact)}
            </NavLink>
          </nav>

          {/* Left Zone (RTL): Inline Search Pill + Account + Wishlist + Cart Bag */}
          <div
            onMouseEnter={() => setMegaMenu(null)}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center bg-[#FFF8F0]/95 border border-[#EBD3B8] focus-within:border-[#C99752] rounded-full px-3.5 py-1.5 w-44 xl:w-52 shadow-xs"
            >
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t(UI_TEXT.nav.searchPlaceholder)}
                className="flex-1 bg-transparent text-xs text-[#38251B] placeholder:text-[#947963] focus:outline-none min-w-0"
              />
              <button
                type="submit"
                aria-label={t({ fa: 'جستجو', en: 'Search' })}
                className="text-[#452514] hover:text-[#C99752] shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" strokeWidth={2} />
              </button>
            </form>

            <Link
              to="/search"
              aria-label={t({ fa: 'جستجو', en: 'Search' })}
              className="md:hidden w-9 h-9 rounded-full hover:bg-[#452514]/70 flex items-center justify-center text-[#FFF8F0] hover:text-[#D8AE70] transition-colors"
            >
              <Search className="w-4 h-4" strokeWidth={1.8} />
            </Link>

            <Link
              to="/account"
              aria-label={t({ fa: 'حساب کاربری', en: 'Account' })}
              className="hidden sm:flex w-9 h-9 rounded-full hover:bg-[#452514]/70 items-center justify-center text-[#FFF8F0] hover:text-[#D8AE70] transition-colors"
            >
              <User className="w-4 h-4" strokeWidth={1.8} />
            </Link>

            <Link
              to="/wishlist"
              aria-label={t({ fa: 'علاقه‌مندی‌ها', en: 'Wishlist' })}
              className="relative hidden sm:flex w-9 h-9 rounded-full hover:bg-[#452514]/70 items-center justify-center text-[#FFF8F0] hover:text-[#D8AE70] transition-colors"
            >
              <Heart className="w-4 h-4" strokeWidth={1.8} />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-0.5 -end-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#C99752] text-[#28150E] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {toLocalDigits(wishlistIds.length)}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={t({ fa: 'سبد خرید', en: 'Shopping Bag' })}
              className="relative w-9 h-9 rounded-full bg-[#452514]/75 border border-[#C99752]/40 hover:border-[#D8AE70] flex items-center justify-center text-[#D8AE70] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D8AE70] text-[#28150E] text-[10px] font-bold flex items-center justify-center tabular-nums shadow"
                  >
                    {toLocalDigits(itemCount)}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Desktop MegaMenu */}
        <MegaMenu activeMenu={megaMenu} onClose={() => setMegaMenu(null)} />
      </div>

      {/* Mobile Navigation Drawer */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
};
