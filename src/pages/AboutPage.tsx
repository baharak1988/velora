import React from 'react';
import { Link } from 'react-router-dom';
import { Award, HeartHandshake, Sparkles, Leaf, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const values = [
    {
      Icon: Award,
      title: { fa: 'اصالت بی‌مصالحه', en: 'Uncompromising Provenance' },
      desc: {
        fa: 'انتخاب مستقیم دانه‌های کاکائوی فاین‌فلیور، عربیکای تک‌خاستگاه و زعفران سرگل خراسان.',
        en: 'Direct sourcing of fine-flavor cacao, high-altitude Arabica, and Grade-A Khorasan saffron.',
      },
    },
    {
      Icon: HeartHandshake,
      title: { fa: 'هنر دست استادکاران', en: 'Human Craftsmanship' },
      desc: {
        fa: 'تمپرینگ، ترافل‌سازی، برشته‌کاری و گره‌زدن هر روبان ساتن به صورت دستی در کارگاه ولورا.',
        en: 'Every ganache is hand-tempered, every roast lot profiled by hand, and every ribbon tied in-house.',
      },
    },
    {
      Icon: Sparkles,
      title: { fa: 'زیبایی‌شناسی هدیه', en: 'Ritual of Gifting' },
      desc: {
        fa: 'بسته‌بندی نفیس با الهام از معماری ایرانی و طراحی معاصر برای ساخت خاطره‌ای ماندگار.',
        en: 'Packaging inspired by classical Persian proportion and contemporary tactile luxury.',
      },
    },
    {
      Icon: Leaf,
      title: { fa: 'طراوت و سلامت طبیعی', en: 'Natural Purity' },
      desc: {
        fa: 'عاری از روغن پالم و اسانس‌های مصنوعی؛ تکیه بر کره کاکائوی خالص، عسل و گلاب کاشان.',
        en: 'Zero palm oil or artificial flavorings—relying purely on cocoa butter, wild honey, and damask rose.',
      },
    },
  ];

  return (
    <div className="bg-[#F7EBDD] min-h-screen">
      {/* Editorial Hero */}
      <section className="relative bg-[#28150E] text-[#FFF8F0] overflow-hidden">
        <SafeImage
          src="/src/assets/images/velora_hero_showcase_1797189793063.jpg"
          alt={t({ fa: 'داستان ولورا', en: 'The Story of VELORA' })}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#28150E] via-[#28150E]/75 to-[#28150E]/60" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F7EBDD] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="mb-5 [&_*]:text-[#EBD3B8]">
            <Breadcrumbs items={[{ label: { fa: 'درباره ما', en: 'About VELORA' } }]} />
          </div>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold text-[#D8AE70] mb-3">
              {t({ fa: 'روایتی از طعم، عشق و ظرافت', en: 'A Story of Craft, Warmth & Elegance' })}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFF8F0] leading-tight">
              {t({ fa: 'داستان ولورا', en: 'The House of VELORA' })}
            </h1>
            <p className="mt-5 text-sm sm:text-lg text-[#EBD3B8] max-w-2xl mx-auto leading-relaxed">
              {t({
                fa: 'ما در ولورا باور داریم که لذت‌های ظریف زندگی—بوی قهوه تازه در سپیده‌دم، شکست ترد شکلات تلخ و گشودن یک جعبه هدیه زیبا—می‌توانند لحظه‌های معمولی را به خاطراتی جاودان بدل کنند.',
                en: 'At VELORA, we believe life’s quietest pleasures—the bloom of freshly roasted coffee, the clean snap of single-origin chocolate, the untying of a satin ribbon—turn ordinary moments into enduring memories.',
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold text-[#C99752]">
              {t({ fa: 'فلسفه برند', en: 'Brand Philosophy' })}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B] leading-snug">
              {t({
                fa: 'بیش از یک نام؛ تجربه‌ای حسی در جزئیات',
                en: 'More Than a Confectioner; An Architecture of Taste',
              })}
            </h2>
            <p className="text-sm sm:text-base text-[#70432D] leading-relaxed">
              {t({
                fa: 'نام ولورا از پیوند «ولوت» (نرمی مخملی شکلات) و «اورا» (هاله طلایی عطر قهوه) شکل گرفته است. از روز نخست، هدف ما خلق بوتیکی بود که فرهنگ اصیل مهمان‌نوازی ایرانی را با استانداردهای مدرن شکلات‌سازی و برشته‌کاری جهانی پیوند دهد.',
                en: 'Born from the union of Velvet and Aura, VELORA bridges centuries-old Iranian hospitality with contemporary European chocolatiering and micro-lot coffee roasting.',
              })}
            </p>
            <p className="text-sm sm:text-base text-[#70432D] leading-relaxed">
              {t({
                fa: 'هر محصول پیش از رسیدن به دستان شما از فیلتر دقیق طعم‌شناسی، طراحی بسته‌بندی و کنترل کیفیت دمایی عبور می‌کند تا نخستین نگاه به اندازه آخرین طعم شگفت‌انگیز باشد.',
                en: 'Every creation passes through rigorous sensory cupping, hand-finishing, and bespoke packaging design so the unboxing feels as extraordinary as the final bite.',
              })}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#EBD3B8] shadow-md aspect-[4/3] bg-[#FFF8F0]">
              <SafeImage
                src="/src/assets/images/velora_gourmet_treats_1797189795691.jpg"
                alt={t({ fa: 'مواد اولیه خالص ولورا', en: 'VELORA Pure Ingredients' })}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Chocolate Storytelling Band: Chocolate & Coffee Craftsmanship */}
      <section className="bg-[#28150E] text-[#FFF8F0] py-16 sm:py-20 border-y border-[#C99752]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#C99752]/30">
                <SafeImage
                  src="/src/assets/images/velora_luxury_chocolates_1797189793078.jpg"
                  alt="Artisan Chocolates"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#C99752]/30 mt-6">
                <SafeImage
                  src="/src/assets/images/velora_specialty_coffee_1797189793757.jpg"
                  alt="Specialty Coffee"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5">
              <span className="text-xs font-semibold text-[#D8AE70]">
                {t({ fa: 'هنر شکلات و قهوه تخصصی', en: 'Chocolate & Coffee Craftsmanship' })}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFF8F0]">
                {t({
                  fa: 'دقت در دما، احترام به خاستگاه',
                  en: 'Precision in Every Degree, Respect for Every Harvest',
                })}
              </h2>
              <p className="text-sm sm:text-base text-[#EBD3B8] leading-relaxed">
                {t({
                  fa: 'در کارگاه شکلات‌سازی ما، دانه‌های کاکائوی اکوادوری طی ۴۸ ساعت سنگ‌ساب می‌شوند تا ذرات به نرمی ابریشم برسند. هم‌زمان در رستر ولورا، عربیکای ارتفاعات اتیوپی و کلمبیا به صورت هفتگی با پروفیل‌های حرارتی دقیق برشته می‌شوند تا هر فنجان، مکمل شکلات‌های دست‌ساز ما باشد.',
                  en: 'Inside our atelier, Ecuadorian cacao nibs are stone-conched for 48 hours to achieve effortless velvet smoothness, while Ethiopian and Colombian Arabica micro-lots are freshly drum-roasted each week to pair harmoniously with our pralines.',
                })}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/category/chocolate"
                  className="bg-[#D8AE70] hover:bg-[#C99752] text-[#28150E] text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
                >
                  {t({ fa: 'کلکسیون شکلات‌ها', en: 'Explore Chocolates' })}
                </Link>
                <Link
                  to="/category/coffee"
                  className="border border-[#D8AE70]/50 text-[#FFF8F0] hover:bg-[#452514] text-xs font-semibold px-5 py-2.5 rounded-xl transition-colors"
                >
                  {t({ fa: 'قهوه‌های تخصصی', en: 'Explore Coffee' })}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Souvenirs & Gifts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden border border-[#EBD3B8] shadow-md aspect-[4/3]">
              <SafeImage
                src="/src/assets/images/velora_persian_souvenirs_1797189794871.jpg"
                alt={t({ fa: 'سوغاتی‌ها و هدایای اصیل', en: 'Curated Souvenirs & Gifts' })}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span className="text-xs font-semibold text-[#C99752]">
              {t({ fa: 'میراث و تشریفات هدیه‌دادن', en: 'Curated Souvenirs & Gifts' })}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#38251B]">
              {t({
                fa: 'سوغاتی‌هایی در تراز هدایای سلطنتی',
                en: 'Iranian Heritage, Dressed for the World',
              })}
            </h2>
            <p className="text-sm sm:text-base text-[#70432D] leading-relaxed">
              {t({
                fa: 'مجموعه سوغاتی‌های ولورا گامی فراتر از بسته‌بندی‌های سنتی است؛ ما زعفران سرگل خراسان، گز پسته اصفهان و صنایع‌دستی میناکاری را با بسته‌بندی حفاظتی مدرن ترکیب کرده‌ایم تا با افتخار به عزیزانتان در هر کجای دنیا هدیه دهید.',
                en: 'Our Heritage line elevates Iran’s iconic delicacies—from saffron and pistachio Gaz to hand-painted Minakari keepsakes—into travel-ready luxury gift boxes worthy of international milestones.',
              })}
            </p>
            <Link
              to="/gifts"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#452514] hover:text-[#C99752]"
            >
              <span>{t({ fa: 'مشاهده کلکسیون هدایا', en: 'View Luxury Gift Collection' })}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-editorial text-3xl font-bold text-[#38251B]">
            {t({ fa: 'ارزش‌های بنیادین ولورا', en: 'Our Core Pillars' })}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#F7EBDD] border border-[#C99752]/40 flex items-center justify-center text-[#C99752]">
                <v.Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#38251B]">{t(v.title)}</h3>
              <p className="text-xs sm:text-sm text-[#70432D] leading-relaxed">{t(v.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Statement */}
      <section className="bg-[#FFF8F0] border-y border-[#EBD3B8] py-14 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="font-serif-brand italic text-xl sm:text-2xl text-[#C99752]">
            A Taste of Elegance
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold text-[#38251B] mt-2">
            {t({
              fa: 'دعوت به کشف طعم‌هایی که ماندگار می‌شوند',
              en: 'Discover Flavors Crafted to Be Remembered',
            })}
          </h2>
          <Link
            to="/shop"
            className="btn-gold-shimmer inline-flex items-center gap-2 mt-7 bg-[#452514] hover:bg-[#28150E] text-[#FFF8F0] font-semibold text-sm px-8 py-3.5 rounded-xl transition-colors"
          >
            <span>{t({ fa: 'ورود به فروشگاه ولورا', en: 'Enter the Boutique' })}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
};
