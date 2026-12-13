import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Gift, Briefcase, Sparkles, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

export const GiftsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [searchParams] = useSearchParams();

  const [occasion, setOccasion] = useState<string>(searchParams.get('occasion') || 'all');
  const [recipient, setRecipient] = useState<string>('all');
  const [giftType, setGiftType] = useState<string>(searchParams.get('type') || 'all');
  const [budget, setBudget] = useState<'all' | 'under-25' | '25-40' | 'over-40'>('all');

  const [corpCompany, setCorpCompany] = useState('');
  const [corpEmail, setCorpEmail] = useState('');
  const [corpQty, setCorpQty] = useState('25');
  const [corpSent, setCorpSent] = useState(false);

  const giftProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const isGiftCapable = p.category === 'gifts' || Boolean(p.occasionTags?.length);
      if (!isGiftCapable) return false;
      if (occasion !== 'all' && !p.occasionTags?.includes(occasion as never)) return false;
      if (recipient !== 'all' && !p.recipientTags?.includes(recipient as never)) return false;
      if (giftType !== 'all' && p.giftType !== giftType) return false;
      if (budget === 'under-25' && p.priceToman >= 2500000) return false;
      if (budget === '25-40' && (p.priceToman < 2500000 || p.priceToman > 4000000)) return false;
      if (budget === 'over-40' && p.priceToman <= 4000000) return false;
      return true;
    });
  }, [occasion, recipient, giftType, budget]);

  const handleCorpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpCompany.trim() || !corpEmail.trim()) return;
    setCorpSent(true);
    setCorpCompany('');
    setCorpEmail('');
  };

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      {/* Gift Hero */}
      <section className="relative bg-[#28150E] text-[#FFF8F0] overflow-hidden">
        <SafeImage
          src="/src/assets/images/velora_gift_collection_1797189796384.jpg"
          alt={t({ fa: 'کلکسیون هدایای لوکس ولورا', en: 'VELORA Gift Collection' })}
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28150E] via-[#28150E]/65 to-[#28150E]/45" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F7EBDD] to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="mb-4 flex justify-start [&_*]:text-[#EBD3B8]">
            <Breadcrumbs items={[{ label: { fa: 'پک‌های هدیه', en: 'Gift Collection' } }]} />
          </div>
          <p className="text-xs font-semibold text-[#D8AE70] mb-2">
            {t({ fa: 'تشریفات هدیه‌دادن ولورا', en: 'VELORA Gifting Concierge' })}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#FFF8F0] max-w-2xl mx-auto leading-tight">
            {t({ fa: 'هدیه‌ای در شأن عزیزترین لحظه‌ها', en: 'Luxury Gift Boxes & Bespoke Hampers' })}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EBD3B8] max-w-xl mx-auto leading-relaxed">
            {t({
              fa: 'پک‌های هدیه با روبان ساتن طلایی، مهر مومی دست‌ساز و امکان درج پیام اختصاصی برای مناسبت‌های شخصی و سازمانی.',
              en: 'Dressed in champagne satin and gold wax seals, crafted for personal milestones and executive appreciation.',
            })}
          </p>
        </div>
      </section>

      {/* Interactive Gift Finder Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-5 sm:p-7 mb-8 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#38251B] flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#C99752]" />
              <span>{t({ fa: 'یافتن هدیه ایده‌آل', en: 'Curated Gift Finder' })}</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setOccasion('all');
                setRecipient('all');
                setGiftType('all');
                setBudget('all');
              }}
              className="text-xs font-semibold text-[#70432D] hover:text-[#C99752] cursor-pointer"
            >
              {t({ fa: 'نمایش همه', en: 'Reset All' })}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-[#947963] mb-1.5">
                {t({ fa: 'مناسبت', en: 'Occasion' })}
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2.5 text-xs font-medium text-[#38251B]"
              >
                <option value="all">{t({ fa: 'همه مناسبت‌ها', en: 'All Occasions' })}</option>
                <option value="corporate">{t({ fa: 'رسمی و سازمانی', en: 'Corporate & Executive' })}</option>
                <option value="birthday">{t({ fa: 'تولد و سالگرد', en: 'Birthday & Anniversary' })}</option>
                <option value="wedding">{t({ fa: 'نامزدی و عروسی', en: 'Wedding & Celebration' })}</option>
                <option value="nowruz">{t({ fa: 'نوروز و اعیاد', en: 'Seasonal & Nowruz' })}</option>
                <option value="thank-you">{t({ fa: 'سپاس‌گزاری', en: 'Thank You' })}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#947963] mb-1.5">
                {t({ fa: 'گیرنده هدیه', en: 'Recipient' })}
              </label>
              <select
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2.5 text-xs font-medium text-[#38251B]"
              >
                <option value="all">{t({ fa: 'همه افراد', en: 'Anyone Special' })}</option>
                <option value="vip">{t({ fa: 'مهمانان ویژه (VIP)', en: 'VIP & Executives' })}</option>
                <option value="partner">{t({ fa: 'همسر / شریک زندگی', en: 'Partner & Loved One' })}</option>
                <option value="family">{t({ fa: 'خانواده و دوستان', en: 'Family & Friends' })}</option>
                <option value="colleague">{t({ fa: 'همکاران و شرکا', en: 'Colleagues & Clients' })}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#947963] mb-1.5">
                {t({ fa: 'نوع پک هدیه', en: 'Gift Format' })}
              </label>
              <select
                value={giftType}
                onChange={(e) => setGiftType(e.target.value)}
                className="w-full bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2.5 text-xs font-medium text-[#38251B]"
              >
                <option value="all">{t({ fa: 'همه مدل‌ها', en: 'All Formats' })}</option>
                <option value="box">{t({ fa: 'جعبه‌های شکلات لوکس', en: 'Signature Gift Boxes' })}</option>
                <option value="hamper">{t({ fa: 'پک‌های ترکیبی و سوغاتی', en: 'Curated Hampers' })}</option>
                <option value="personalized">{t({ fa: 'شخصی‌سازی‌شده با نشان', en: 'Personalized Editions' })}</option>
                <option value="seasonal">{t({ fa: 'کالکشن فصلی', en: 'Seasonal Collections' })}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#947963] mb-1.5">
                {t({ fa: 'محدوده بودجه', en: 'Budget Tier' })}
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value as typeof budget)}
                className="w-full bg-[#F7EBDD] border border-[#EBD3B8] rounded-xl px-3 py-2.5 text-xs font-medium text-[#38251B]"
              >
                <option value="all">{t({ fa: 'تمام رده‌های قیمتی', en: 'All Budgets' })}</option>
                <option value="under-25">
                  {lang === 'fa' ? 'تا ۲.۵ میلیون تومان' : 'Under $50'}
                </option>
                <option value="25-40">
                  {lang === 'fa' ? '۲.۵ تا ۴ میلیون تومان' : '$50 – $80'}
                </option>
                <option value="over-40">
                  {lang === 'fa' ? 'بالای ۴ میلیون تومان' : 'Over $80'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Filtered Gift Products */}
        {giftProducts.length === 0 ? (
          <div className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-10 text-center">
            <p className="text-base font-bold text-[#38251B]">
              {t({ fa: 'پک هدیه‌ای با این ترکیب فیلتر یافت نشد.', en: 'No gift sets match these filters.' })}
            </p>
            <button
              type="button"
              onClick={() => {
                setOccasion('all');
                setRecipient('all');
                setGiftType('all');
                setBudget('all');
              }}
              className="mt-4 bg-[#D8AE70] text-[#28150E] text-xs font-semibold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              {t({ fa: 'نمایش تمام هدایا', en: 'Show All Gifts' })}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Corporate & Personalized Gifts Section */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#28150E] text-[#FFF8F0] border border-[#C99752]/40 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#452514] border border-[#C99752]/40 flex items-center justify-center text-[#D8AE70] mb-4">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FFF8F0]">
                {t({ fa: 'هدایای سازمانی و اختصاصی', en: 'Corporate & Bespoke Gifting' })}
              </h2>
              <p className="text-sm text-[#EBD3B8] mt-3 leading-relaxed">
                {t({
                  fa: 'از رویدادهای مدیریتی تا هدایای سال نو برای تیم‌ها و مشتریان کلیدی؛ پکیج‌های ولورا با حکاکی نشان سازمان شما، کارت خوشنویسی اختصاصی و ارسال هم‌زمان به نشانی‌های متعدد آماده می‌شوند.',
                  en: 'From executive milestones to holiday appreciation, we customize box ribbons, gold-foiled logos, handwritten cards, and multi-destination courier dispatch.',
                })}
              </p>
              <ul className="mt-5 space-y-2 text-xs text-[#D8AE70]">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t({ fa: 'حکاکی طلاکوب نشان تجاری روی جعبه و مهر مومی', en: 'Custom gold-foil logo embossing & wax seal' })}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t({ fa: 'مشاوره رایگان ترکیب شکلات، قهوه و سوغات', en: 'Dedicated concierge tasting curation' })}</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C99752]/20 flex items-center justify-between text-xs text-[#EBD3B8]">
              <span>{t({ fa: 'حداقل تیراژ سازمانی: ۱۰ پک', en: 'Minimum corporate order: 10 boxes' })}</span>
              <Link to="/contact" className="text-[#D8AE70] font-semibold underline">
                {t({ fa: 'گفتگو با مشاور', en: 'Speak with Concierge' })}
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleCorpSubmit}
            className="lg:col-span-6 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-8 space-y-4"
          >
            <h3 className="text-lg font-bold text-[#38251B]">
              {t({ fa: 'درخواست پیش‌فاکتور هدایای سازمانی', en: 'Request Corporate Proposal' })}
            </h3>
            <p className="text-xs text-[#947963]">
              {t({
                fa: 'مشخصات شرکت خود را ثبت کنید تا مشاور تشریفات ولورا ظرف ۲۴ ساعت با شما تماس بگیرد.',
                en: 'Share your organization details and our gifting specialists will reply within 24 hours.',
              })}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#70432D] mb-1">
                  {t({ fa: 'نام شرکت / سازمان *', en: 'Company Name *' })}
                </label>
                <input
                  type="text"
                  required
                  value={corpCompany}
                  onChange={(e) => setCorpCompany(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
              <div>
                <label className="block text-xs text-[#70432D] mb-1">
                  {t({ fa: 'تعداد تقریبی پک', en: 'Estimated Quantity' })}
                </label>
                <input
                  type="number"
                  min={10}
                  value={corpQty}
                  onChange={(e) => setCorpQty(e.target.value)}
                  className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#70432D] mb-1">
                {t({ fa: 'ایمیل یا شماره تماس سازمانی *', en: 'Work Email *' })}
              </label>
              <input
                type="email"
                required
                dir="ltr"
                value={corpEmail}
                onChange={(e) => setCorpEmail(e.target.value)}
                className="w-full bg-[#F7EBDD]/60 border border-[#EBD3B8] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C99752]"
              />
            </div>
            <button
              type="submit"
              className="btn-gold-shimmer w-full bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] text-sm font-semibold py-3 rounded-xl cursor-pointer transition-colors"
            >
              {t({ fa: 'ارسال درخواست مشاوره', en: 'Submit Corporate Inquiry' })}
            </button>
            {corpSent && (
              <p className="text-xs font-semibold text-[#452514] inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#C99752]" />
                {t({
                  fa: 'درخواست شما ثبت شد. همکاران ما به‌زودی با شما تماس می‌گیرند.',
                  en: 'Inquiry received! Our concierge team will reach out shortly.',
                })}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
