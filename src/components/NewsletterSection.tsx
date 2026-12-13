import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';

export const NewsletterSection: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section className="py-14 sm:py-16 bg-[#F7EBDD]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl px-6 py-10 sm:px-12 shadow-sm">
          <div className="w-11 h-11 rounded-full bg-[#F7EBDD] border border-[#C99752]/40 flex items-center justify-center mx-auto mb-4 text-[#C99752]">
            <Mail className="w-5 h-5" strokeWidth={1.6} />
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#38251B]">
            {t(UI_TEXT.newsletter.title)}
          </h2>
          <p className="text-sm text-[#947963] mt-2 max-w-lg mx-auto">
            {t(UI_TEXT.newsletter.subtitle)}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-lg mx-auto"
            noValidate
          >
            <label htmlFor="newsletter-email" className="sr-only">
              {t(UI_TEXT.newsletter.placeholder)}
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder={t(UI_TEXT.newsletter.placeholder)}
              className="flex-1 bg-[#F7EBDD]/70 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-3 text-sm text-[#38251B] placeholder:text-[#947963]"
            />
            <button
              type="submit"
              className="btn-gold-shimmer bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-medium text-sm px-7 py-3 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(UI_TEXT.newsletter.button)}
            </button>
          </form>

          {status === 'success' && (
            <p className="mt-3 text-xs font-medium text-[#452514] inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#C99752]" />
              {t(UI_TEXT.newsletter.success)}
            </p>
          )}
          {status === 'error' && (
            <p className="mt-3 text-xs font-medium text-[#8B2E2E]">
              {t(UI_TEXT.newsletter.invalid)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
