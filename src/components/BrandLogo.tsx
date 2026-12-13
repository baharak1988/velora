import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  layout?: 'stacked' | 'inline';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  showTagline = true,
  size = 'md',
  layout = 'stacked',
}) => {
  const { lang } = useLanguage();
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#D8AE70' : '#452514';
  const accentColor = '#C99752';
  const subColor = isLight ? '#EBD3B8' : '#70432D';

  const emblemSize =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';
  const titleSize =
    size === 'sm' ? 'text-base sm:text-lg' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl';

  const sloganText = lang === 'fa' ? 'طعم ظرافت و لذت' : 'A TASTE OF ELEGANCE';

  const emblemSvg = (
    <svg
      viewBox="0 0 80 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${emblemSize} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="veloraGoldGrad" x1="8" y1="8" x2="72" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1D49E" />
          <stop offset="45%" stopColor="#D8AE70" />
          <stop offset="100%" stopColor="#B8833D" />
        </linearGradient>
      </defs>
      <path
        d="M14 14H28L25 18L40 53L35 61L18 19L14 14Z"
        fill="url(#veloraGoldGrad)"
      />
      <path
        d="M54 14H66L62 18L43 56L40 51L56 18L54 14Z"
        fill="url(#veloraGoldGrad)"
      />
      <path
        d="M31 11C44 4 61 12 58 29C55 43 41 51 35 65C43 54 63 44 63 26C63 10 45 2 31 11Z"
        fill="url(#veloraGoldGrad)"
      />
      <path
        d="M23 26C16 36 18 50 30 57"
        stroke="url(#veloraGoldGrad)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <g transform="translate(46 27) rotate(32)">
        <ellipse cx="0" cy="0" rx="8.5" ry="12" fill="url(#veloraGoldGrad)" />
        <path
          d="M0 -10.5C-2.5 -4 2.5 4 0 10.5"
          stroke="#28150E"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );

  const taglineEl = showTagline ? (
    <div className="flex items-center gap-1.5 mt-1">
      <span className="w-3 h-px opacity-75" style={{ backgroundColor: accentColor }} />
      <span
        className={
          lang === 'fa'
            ? 'text-[10px] font-medium whitespace-nowrap'
            : 'font-serif-brand text-[9px] uppercase whitespace-nowrap'
        }
        style={{
          color: subColor,
          letterSpacing: lang === 'fa' ? '0px' : '0.16em',
        }}
      >
        {sloganText}
      </span>
      <span className="w-3 h-px opacity-75" style={{ backgroundColor: accentColor }} />
    </div>
  ) : null;

  if (layout === 'inline') {
    return (
      <Link
        to="/"
        className="inline-flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99752] rounded-lg"
        aria-label="VELORA Home"
      >
        {emblemSvg}
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif-brand ${titleSize} font-semibold uppercase transition-colors`}
            style={{ color: primaryColor, letterSpacing: '0.16em' }}
          >
            VELORA
          </span>
          {taglineEl}
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/"
      className="inline-flex flex-col items-center text-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99752] rounded-lg"
      aria-label="VELORA Home"
    >
      <div className="transition-transform duration-200 group-hover:scale-105">
        {emblemSvg}
      </div>
      <span
        className={`font-serif-brand ${titleSize} font-semibold uppercase leading-none mt-0.5`}
        style={{ color: primaryColor, letterSpacing: '0.18em' }}
      >
        VELORA
      </span>
      {taglineEl}
    </Link>
  );
};
