import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const FAQPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id || '');

  const visibleItems =
    selectedCat === 'all'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCat);

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: { fa: 'سوالات متداول', en: 'FAQ' } }]} />

        <div className="mt-6 text-center">
          <p className="text-xs font-semibold text-[#C99752] mb-2">
            {t({ fa: 'راهنمای خرید و خدمات مشتریان', en: 'VELORA Customer Care' })}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#38251B]">
            {t({ fa: 'سوالات متداول', en: 'Frequently Asked Questions' })}
          </h1>
          <p className="text-sm text-[#70432D] mt-2">
            {t({
              fa: 'پاسخ پرسش‌های رایج درباره ثبت سفارش، ارسال خنک شکلات، کیفیت و بسته‌بندی هدیه.',
              en: 'Everything you need to know about ordering, chilled delivery, freshness, and gifting.',
            })}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              selectedCat === 'all'
                ? 'bg-[#452514] text-[#FFF8F0]'
                : 'bg-[#FFF8F0] border border-[#EBD3B8] text-[#452514]'
            }`}
          >
            {t({ fa: 'همه موضوعات', en: 'All Topics' })}
          </button>
          {FAQ_CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setSelectedCat(c.key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                selectedCat === c.key
                  ? 'bg-[#452514] text-[#FFF8F0]'
                  : 'bg-[#FFF8F0] border border-[#EBD3B8] text-[#452514]'
              }`}
            >
              {t(c.label)}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="mt-8 space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-[#F7EBDD]/40 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-[#38251B]">
                    {t(item.question)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C99752] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm text-[#70432D] leading-relaxed border-t border-[#EBD3B8]/50">
                        {t(item.answer)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-6">
          <p className="text-sm font-semibold text-[#38251B]">
            {t({ fa: 'پرسش دیگری دارید؟', en: 'Still have a question?' })}
          </p>
          <Link
            to="/contact"
            className="inline-block mt-3 bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs font-bold px-6 py-2.5 rounded-xl transition-colors"
          >
            {t({ fa: 'ارتباط با پشتیبانی ولورا', en: 'Contact VELORA Concierge' })}
          </Link>
        </div>
      </div>
    </div>
  );
};
