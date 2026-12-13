import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { BilingualText, Direction, Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  dir: Direction;
  setLang: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (text: BilingualText) => string;
  toLocalDigits: (input: string | number) => string;
  formatPrice: (priceToman: number, priceUsd?: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(val: string | number): string {
  return String(val).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('velora_lang');
      return saved === 'en' || saved === 'fa' ? saved : 'fa';
    } catch {
      return 'fa';
    }
  });

  const dir: Direction = lang === 'fa' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('velora_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, dir]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLangState((prev) => (prev === 'fa' ? 'en' : 'fa'));
  }, []);

  const t = useCallback(
    (text: BilingualText) => {
      return text[lang];
    },
    [lang]
  );

  const toLocalDigits = useCallback(
    (input: string | number) => {
      return lang === 'fa' ? toPersianDigits(input) : String(input);
    },
    [lang]
  );

  const formatPrice = useCallback(
    (priceToman: number, priceUsd?: number) => {
      if (lang === 'fa') {
        const formatted = priceToman.toLocaleString('en-US');
        return `${toPersianDigits(formatted)} تومان`;
      }
      const usd = priceUsd ?? Math.round(priceToman / 50000);
      return `$${usd.toLocaleString('en-US')}.00`;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{ lang, dir, setLang, toggleLanguage, t, toLocalDigits, formatPrice }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
