import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface CategoryCardProps {
  category: CategoryInfo;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#28150E] border border-[#FFF8F0]/70 shadow-md hover:shadow-xl transition-all duration-300 block"
    >
      <SafeImage
        src={category.image}
        alt={t(category.name)}
        fallbackTitle={t(category.name)}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#28150E]/90 via-[#28150E]/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-[#FFF8F0] truncate">
            {t(category.name)}
          </h3>
          <p className="text-[11px] sm:text-xs text-[#EBD3B8] mt-0.5 truncate">
            {t(category.shortTagline)}
          </p>
        </div>

        <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#DFB87A] to-[#C4904B] text-[#28150E] flex items-center justify-center shrink-0 shadow transition-transform duration-200 group-hover:scale-110">
          <ArrowIcon className="w-4 h-4" strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  );
};
