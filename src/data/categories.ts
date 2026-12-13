import { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'chocolate',
    name: {
      fa: 'شکلات‌های لوکس',
      en: 'Luxury Chocolates',
    },
    shortTagline: {
      fa: 'لذت در هر تکه',
      en: 'Indulgence in every bite',
    },
    heroTitle: {
      fa: 'هنر شکلات‌سازی دست‌ساز ولورا',
      en: 'The Art of Artisanal Chocolate',
    },
    heroSubtitle: {
      fa: 'تک‌خاستگاه‌های کمیاب، پرالین‌های فندقی و ترافل‌های مزین به ورق طلای خوراکی',
      en: 'Single-origin dark bars, roasted hazelnut pralines, and 24k gold-dusted truffles',
    },
    description: {
      fa: 'مجموعه شکلات‌های ولورا با استفاده از دانه‌های کاکائوی برگزیده آمریکای جنوبی، کره کاکائوی خالص و مغزهای برشته‌شده در کارگاه تخصصی ما با دمای کنترل‌شده تمپر و دست‌ساز می‌شوند.',
      en: 'Crafted in small batches in our atelier using rare single-origin cacao, pure cocoa butter, slow-roasted Mediterranean hazelnuts, and delicate botanical infusions.',
    },
    storyHighlight: {
      fa: 'تمپرینگ دقیق برای درخشش مخملی و شکست ترد و بی‌نقص',
      en: 'Precision stone-conched & tempered for a velvety snap and lingering finish',
    },
    tastingNotes: [
      { fa: 'کاکائو ۷۵٪ اکوادور', en: '75% Ecuadorian Cacao' },
      { fa: 'پرالین فندق برشته', en: 'Roasted Hazelnut Praline' },
      { fa: 'زعفران و گل محمدی', en: 'Persian Saffron & Damask Rose' },
    ],
    image: '/src/assets/images/velora_luxury_chocolates_1797189793078.jpg',
    heroImage: '/src/assets/images/velora_luxury_chocolates_1797189793078.jpg',
    accentLabel: {
      fa: 'دست‌ساز در کارگاه ولورا',
      en: 'VELORA Chocolate Atelier',
    },
  },
  {
    slug: 'coffee',
    name: {
      fa: 'قهوه و نوشیدنی‌ها',
      en: 'Specialty Coffee',
    },
    shortTagline: {
      fa: 'عطر و طعم بی‌نظیر',
      en: 'Aroma of pure craft',
    },
    heroTitle: {
      fa: 'دانه‌های تخصصی رست‌شده برای لحظه‌های ناب',
      en: 'Small-Batch Roasted Arabica & Espresso',
    },
    heroSubtitle: {
      fa: 'عربیکای تک‌خاستگاه ارتفاعات اتیوپی و کلمبیا، برشته‌شده با پروفیل اختصاصی ولورا',
      en: 'High-altitude Arabica harvests from Ethiopia & Colombia, freshly micro-roasted weekly',
    },
    description: {
      fa: 'قهوه‌های ولورا از مزارع پایدار در ارتفاعات بالای ۱۸۰۰ متر دست‌چین شده و در دسته‌های کوچک برشته می‌شوند تا تعادل میان شیرینی کاراملی، نت‌های شکلاتی و عطر گل‌دار به کمال برسد.',
      en: 'Selected from high-altitude micro-lots above 1,800m, our beans are roasted in small drums to highlight rich cocoa undertones, velvety crema, and bright floral clarity.',
    },
    storyHighlight: {
      fa: 'بسته‌بندی سوپاپ‌دار سه‌لایه برای حفظ عطر تازه تا آخرین فنجان',
      en: 'Nitrogen-flushed valve pouches preserving peak roast aromatics',
    },
    tastingNotes: [
      { fa: 'شکلات تلخ و بادام بوداده', en: 'Dark Chocolate & Toasted Almond' },
      { fa: 'کارامل گرم و عسل وحشی', en: 'Warm Caramel & Wild Honey' },
      { fa: 'اسیدیته لطیف مرکبات', en: 'Delicate Bergamot & Citrus' },
    ],
    image: '/src/assets/images/velora_specialty_coffee_1797189793757.jpg',
    heroImage: '/src/assets/images/velora_specialty_coffee_1797189793757.jpg',
    accentLabel: {
      fa: 'رست هفتگی تخصصی',
      en: 'VELORA Micro-Roastery',
    },
  },
  {
    slug: 'souvenirs',
    name: {
      fa: 'سوغاتی‌های خاص',
      en: 'Artisan Souvenirs',
    },
    shortTagline: {
      fa: 'به‌یادماندنی و اصیل',
      en: 'Timeless Persian heritage',
    },
    heroTitle: {
      fa: 'میراث اصیل ایرانی در قاب ظرافت مدرن',
      en: 'Curated Iranian Heritage & Keepsakes',
    },
    heroSubtitle: {
      fa: 'زعفران سرگل ممتاز، گز پسته دست‌ساز، نبات زعفرانی و جعبه میناکاری اصیل اصفهان',
      en: 'Hand-painted Isfahan Minakari tins, Crimson Saffron, Pistachio Gaz & artisanal sweets',
    },
    description: {
      fa: 'مجموعه سوغاتی‌های ولورا، گنجینه‌ای از خوراکی‌های اصیل و صنایع‌دستی ظریف ایران است که با استانداردهای بسته‌بندی لوکس بین‌المللی برای هدیه به عزیزان و میهمانان ویژه آماده شده‌اند.',
      en: 'Our Heritage collection brings together Iran’s finest culinary treasures and masterwork crafts—from Grade-A Khorasan saffron to hand-enameled keepsake boxes.',
    },
    storyHighlight: {
      fa: 'همراه با شناسنامه اصالت و بسته‌بندی حفاظتی آماده سفر',
      en: 'Accompanied by origin provenance cards in travel-ready protective cases',
    },
    tastingNotes: [
      { fa: 'زعفران قائنات درجه یک', en: 'First-Harvest Khorasan Saffron' },
      { fa: 'پسته سبز رفسنجان و گلاب کاشان', en: 'Rafsanjan Pistachio & Kashan Rosewater' },
      { fa: 'میناکاری دست‌نقش اصفهان', en: 'Hand-Enameled Isfahan Craft' },
    ],
    image: '/src/assets/images/velora_persian_souvenirs_1797189794871.jpg',
    heroImage: '/src/assets/images/velora_souvenirs_hero_banner_1797192475005.jpg',
    accentLabel: {
      fa: 'اصالت و میراث ایرانی',
      en: 'VELORA Heritage Collection',
    },
  },
  {
    slug: 'gifts',
    name: {
      fa: 'پک‌های هدیه',
      en: 'Luxury Gift Boxes',
    },
    shortTagline: {
      fa: 'هدیه‌ای خاص برای عزیزانتان',
      en: 'Wrapped in pure elegance',
    },
    heroTitle: {
      fa: 'مجموعه جعبه‌های هدیه تشریفاتی ولورا',
      en: 'Bespoke Gift Hampers & Keepsake Boxes',
    },
    heroSubtitle: {
      fa: 'ترکیب هنرمندانه شکلات، قهوه تخصصی و سوغاتی‌های منتخب با روبان ساتن طلایی',
      en: 'Thoughtfully composed assortments dressed in signature chocolate boxes & gold satin',
    },
    description: {
      fa: 'هر جعبه هدیه ولورا با دست چیدمان شده، با کاغذ ابریشمی معطر پوشیده می‌شود و همراه با کارت تبریک خوشنویسی‌شده اختصاصی شما تقدیم می‌گردد.',
      en: 'Each VELORA gift box is hand-assembled with satin ribbons, wax-sealed envelopes, and custom tasting assortments designed to leave an unforgettable impression.',
    },
    storyHighlight: {
      fa: 'امکان درج پیام اختصاصی و بسته‌بندی VIP شرکتی و شخصی',
      en: 'Complimentary calligraphy gift card & bespoke corporate branding',
    },
    tastingNotes: [
      { fa: 'جعبه مخملی و روبان ساتن شامپاینی', en: 'Velvet-Touch Boxes & Champagne Satin' },
      { fa: 'مهر مومی طلایی ولورا', en: 'Signature Gold Wax Seal' },
      { fa: 'ارسال مستقیم با ضمانت سلامت', en: 'Temperature-Safe Courier Delivery' },
    ],
    image: '/src/assets/images/velora_gift_collection_1797189796384.jpg',
    heroImage: '/src/assets/images/velora_gift_collection_1797189796384.jpg',
    accentLabel: {
      fa: 'تشریفات هدیه‌دادن',
      en: 'VELORA Gifting Concierge',
    },
  },
  {
    slug: 'gourmet',
    name: {
      fa: 'خوراکی‌های خاص',
      en: 'Gourmet Treats',
    },
    shortTagline: {
      fa: 'طعمی فراتر از انتظار',
      en: 'Curated pantry delicacies',
    },
    heroTitle: {
      fa: 'خوراکی‌های لذیذ و مکمل‌های دست‌ساز',
      en: 'Artisanal Nuts, Candied Citrus & Delicacies',
    },
    heroSubtitle: {
      fa: 'پوست پرتقال شکلاتی، بادام کاراملی‌شده با عسل و پسته برشته زعفرانی',
      en: 'Dark-chocolate dipped Seville orange peel, honey-glazed almonds & saffron pistachios',
    },
    description: {
      fa: 'مکمل‌های لوکس برای همراهی با فنجان اسپرسو یا میزبانی‌های صمیمی عصرانه؛ تهیه‌شده از تازه‌ترین مغزها، میوه‌های خشک دست‌چین و روکش شکلات تلخ بلژیکی.',
      en: 'Crafted as the ideal companion to afternoon espresso or evening gatherings—pairing orchard-fresh nuts and candied citrus with pure Belgian dark couverture.',
    },
    storyHighlight: {
      fa: 'بدون مواد نگهدارنده و با شیرینی متعادل طبیعی',
      en: 'Zero artificial preservatives with delicately balanced natural sweetness',
    },
    tastingNotes: [
      { fa: 'بادام کاراملی و نمک دریایی', en: 'Caramelized Almond & Sea Salt' },
      { fa: 'پوست پرتقال با روکش شکلات ۷۰٪', en: '70% Chocolate Candied Orangettes' },
      { fa: 'پسته خندان برشته زعفرانی', en: 'Saffron-Roasted Persian Pistachios' },
    ],
    image: '/src/assets/images/velora_gourmet_treats_1797189795691.jpg',
    heroImage: '/src/assets/images/velora_gourmet_treats_1797189795691.jpg',
    accentLabel: {
      fa: 'انتخاب سرآشپز ولورا',
      en: 'VELORA Gourmet Pantry',
    },
  },
];
