import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { UI_TEXT } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t, formatPrice, toLocalDigits, lang } = useLanguage();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isInWishlist(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, product.variants[0]?.id, 1, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
      <div>
        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F7EBDD]">
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <SafeImage
              src={product.image}
              alt={t(product.name)}
              fallbackTitle={t(product.name)}
              className={`w-full h-full object-cover ${
                product.imageFocus || 'object-center'
              } transition-transform duration-500 group-hover:scale-105`}
            />
          </Link>

          {/* Circular Wishlist Heart */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={handleWishlist}
            aria-label={wishlisted ? t(UI_TEXT.common.wishlistRemove) : t(UI_TEXT.common.wishlistAdd)}
            className={`absolute top-2.5 ${
              lang === 'fa' ? 'left-2.5' : 'right-2.5'
            } w-8 h-8 rounded-full bg-[#FFF8F0]/95 border border-[#EBD3B8] flex items-center justify-center transition-colors cursor-pointer hover:border-[#C99752] shadow-xs`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                wishlisted ? 'fill-[#C99752] text-[#C99752]' : 'text-[#452514]'
              }`}
              strokeWidth={1.8}
            />
          </motion.button>

          {product.discountPercent ? (
            <span
              className={`absolute top-2.5 ${
                lang === 'fa' ? 'right-2.5' : 'left-2.5'
              } bg-[#28150E]/90 text-[#D8AE70] text-[11px] font-semibold px-2.5 py-1 rounded-md tabular-nums`}
            >
              {lang === 'fa'
                ? `${toLocalDigits(product.discountPercent)}٪ تخفیف`
                : `-${product.discountPercent}%`}
            </span>
          ) : null}
        </div>

        {/* Centered Title & Price matching reference */}
        <div className="pt-3.5 px-1 text-center">
          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="text-sm sm:text-base font-bold text-[#38251B] group-hover:text-[#70432D] transition-colors line-clamp-1">
              {t(product.name)}
            </h3>
          </Link>
          <div className="mt-1.5 flex items-baseline justify-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-[#70432D] tabular-nums">
              {formatPrice(product.priceToman, product.priceUsd)}
            </span>
            {product.originalPriceToman && (
              <span className="text-[11px] text-[#947963] line-through tabular-nums">
                {formatPrice(product.originalPriceToman, product.originalPriceUsd)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Centered Champagne-Gold Pill CTA */}
      <div className="pt-3.5 px-2 pb-1">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`btn-gold-shimmer w-full py-2 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap shadow-xs ${
            justAdded
              ? 'bg-[#452514] text-[#FFF8F0]'
              : 'bg-gradient-to-b from-[#DFB87A] to-[#C4904B] hover:brightness-105 text-[#28150E]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{t(UI_TEXT.common.addedToCart)}</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              <span>
                {product.inStock ? t(UI_TEXT.common.addToCart) : t(UI_TEXT.common.outOfStock)}
              </span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
