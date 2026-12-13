import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BilingualText } from '../types';

export interface BreadcrumbItem {
  label: BilingualText;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  const { t, dir } = useLanguage();
  const Separator = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-[#947963]">
      <Link
        to="/"
        className="hover:text-[#452514] transition-colors whitespace-nowrap"
      >
        {t({ fa: 'خانه', en: 'Home' })}
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <Separator className="w-3.5 h-3.5 text-[#C99752]" />
          {item.to ? (
            <Link
              to={item.to}
              className="hover:text-[#452514] transition-colors whitespace-nowrap"
            >
              {t(item.label)}
            </Link>
          ) : (
            <span className="text-[#452514] font-medium truncate max-w-[240px]">
              {t(item.label)}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
