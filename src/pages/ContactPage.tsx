import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, HelpCircle, Check, Instagram, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setError(
        t({
          fa: 'لطفاً نام، ایمیل معتبر و متن پیام (حداقل ۱۰ کاراکتر) را وارد کنید.',
          en: 'Please provide your name, a valid email, and a message (min 10 characters).',
        })
      );
      return;
    }
    setError('');
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: { fa: 'تماس با ما', en: 'Contact Us' } }]} />

        <div className="mt-6 max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold text-[#C99752] mb-2">
            {t({ fa: 'ارتباط مستقیم با بوتیک ولورا', en: 'VELORA Boutique Concierge' })}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#38251B]">
            {t({ fa: 'تماس با ولورا', en: 'Get in Touch' })}
          </h1>
          <p className="text-sm sm:text-base text-[#70432D] mt-3">
            {t({
              fa: 'برای مشاوره انتخاب هدیه، سفارش‌های سازمانی و پیگیری مرسوله‌ها، همکاران ما با اشتیاق پاسخگوی شما هستند.',
              en: 'Reach out for bespoke gift consultations, corporate orders, or assistance with your order.',
            })}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs"
            noValidate
          >
            <h2 className="text-lg font-bold text-[#38251B]">
              {t({ fa: 'ارسال پیام به تیم پشتیبانی', en: 'Send Us a Message' })}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                  {t({ fa: 'نام و نام خانوادگی *', en: 'Full Name *' })}
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                  {t({ fa: 'ایمیل *', en: 'Email Address *' })}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                {t({ fa: 'موضوع', en: 'Subject' })}
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder={t({ fa: 'مثلاً: سفارش هدیه سازمانی', en: 'e.g., Corporate Gifting Inquiry' })}
                className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#70432D] mb-1.5">
                {t({ fa: 'پیام شما *', en: 'Message *' })}
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] focus:border-[#C99752] focus:outline-none rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            {error && <p className="text-xs font-medium text-[#8B2E2E]">{error}</p>}
            {sent && (
              <p className="text-xs font-semibold text-[#452514] inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#C99752]" />
                {t({
                  fa: 'پیام شما با موفقیت ارسال شد. کارشناسان ولورا به‌زودی پاسخ خواهند داد.',
                  en: 'Thank you! Your message has been sent to our concierge team.',
                })}
              </p>
            )}

            <button
              type="submit"
              className="btn-gold-shimmer bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-semibold text-sm px-8 py-3 rounded-xl cursor-pointer transition-colors"
            >
              {t({ fa: 'ارسال پیام', en: 'Send Message' })}
            </button>
          </form>

          {/* Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#28150E] text-[#FFF8F0] border border-[#C99752]/35 rounded-3xl p-7 space-y-5">
              <h2 className="text-lg font-bold text-[#D8AE70]">
                {t({ fa: 'نشانی و راه‌های ارتباطی', en: 'Boutique Information' })}
              </h2>

              <ul className="space-y-4 text-sm text-[#EBD3B8]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C99752] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FFF8F0]">
                      {t({ fa: 'بوتیک مرکزی تهران', en: 'Flagship Boutique' })}
                    </p>
                    <p className="text-xs mt-0.5">{t(UI_TEXT.footer.address)}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C99752] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FFF8F0]">
                      {t({ fa: 'تلفن پشتیبانی', en: 'Telephone' })}
                    </p>
                    <p className="text-xs mt-0.5 tabular-nums" dir="ltr">
                      {t(UI_TEXT.footer.phone)}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C99752] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FFF8F0]">
                      {t({ fa: 'ایمیل', en: 'Email' })}
                    </p>
                    <p className="text-xs mt-0.5">{UI_TEXT.footer.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C99752] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#FFF8F0]">
                      {t({ fa: 'ساعات کاری', en: 'Boutique Hours' })}
                    </p>
                    <p className="text-xs mt-0.5">{t(UI_TEXT.footer.hours)}</p>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#C99752]/20 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D8AE70] hover:underline"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://telegram.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D8AE70] hover:underline"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            <Link
              to="/faq"
              className="block bg-[#FFF8F0] border border-[#EBD3B8] hover:border-[#C99752] rounded-2xl p-5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F7EBDD] flex items-center justify-center text-[#C99752]">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#38251B]">
                    {t({ fa: 'پاسخ سریع در سوالات متداول', en: 'Looking for Quick Answers?' })}
                  </h3>
                  <p className="text-xs text-[#947963] mt-0.5">
                    {t({
                      fa: 'شرایط ارسال خنک، بسته‌بندی هدیه و پیگیری سفارش را ببینید',
                      en: 'Explore shipping, gift wrapping & quality guarantees in our FAQ',
                    })}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
