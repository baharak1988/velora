import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'how-to-brew-better-coffee',
    category: 'coffee',
    categoryLabel: {
      fa: 'فرهنگ قهوه',
      en: 'Coffee Craft',
    },
    title: {
      fa: 'چگونه قهوه‌ای بهتر بنوشیم؟',
      en: 'How to Brew a More Expressive Cup of Coffee',
    },
    excerpt: {
      fa: 'رازهای دمای آب، درجه آسیاب و زمان دم‌آوری برای آزادسازی لطیف‌ترین عطرهای عربیکای تخصصی.',
      en: 'From water chemistry and bloom timing to grind calibration—unlocking the velvety notes of specialty Arabica at home.',
    },
    author: {
      fa: 'کیانوش پرتوی',
      en: 'Kianoosh Partovi',
    },
    authorRole: {
      fa: 'سرپرست برشته‌کاری ولورا',
      en: 'Head Roaster, VELORA',
    },
    publishedAt: {
      fa: '۱۸ آبان ۱۴۰۴',
      en: 'November 9, 2025',
    },
    readingTime: {
      fa: '۵ دقیقه مطالعه',
      en: '5 min read',
    },
    image: '/src/assets/images/velora_specialty_coffee_1797189793757.jpg',
    featured: true,
    sections: [
      {
        heading: {
          fa: 'شروع آیین صبحگاهی با احترام به دانه',
          en: 'Beginning the Ritual with Freshly Ground Beans',
        },
        paragraphs: [
          {
            fa: 'قهوه تنها یک نوشیدنی بیدارکننده نیست؛ یک گفت‌وگوی آرام با زمان است. نخستین گام برای تجربه‌ای متفاوت، آسیاب کردن دانه قهوه درست پیش از دم‌آوری است. دانه‌های تازه رست‌شده طی پانزده دقیقه پس از آسیاب، بخش عمده عطرهای فرار خود را آزاد می‌کنند.',
            en: 'Coffee is more than a morning stimulant; it is a quiet conversation with craft. The single most transformative change you can make at home is grinding whole beans moments before brewing, capturing volatile floral and cocoa aromatics before they fade.',
          },
          {
            fa: 'برای اسپرسو، بافتی شبیه به نمک نرم و برای دم‌آوری دستی V60 بافتی کمی درشت‌تر مانند شکر قهوه‌ای ایده‌آل است.',
            en: 'Aim for a fine table-salt consistency for espresso extraction, and a medium-fine sea-sand texture for V60 or Chemex pour-over rituals.',
          },
        ],
        quote: {
          fa: 'دمای ایده‌آل آب بین ۹۲ تا ۹۴ درجه سانتی‌گراد، مرز میان تلخی زننده و شیرینی کاراملی قهوه است.',
          en: 'Water between 92°C and 94°C is the golden threshold where harsh bitterness gives way to honeyed sweetness.',
        },
      },
      {
        heading: {
          fa: 'تناسب زرین و همراهی با شکلات تلخ',
          en: 'The Golden Ratio & Chocolate Pairing',
        },
        paragraphs: [
          {
            fa: 'در دم‌آوری فیلتری، نسبت ۶ گرم قهوه به ازای هر ۱۰۰ میلی‌لیتر آب، شفافیت و تعادل بی‌نظیری می‌سازد. ریختن آب با جریان آرام و دایره‌ای، بستر قهوه را یکنواخت خیس کرده و اجازه می‌دهد طعم‌های شکلاتی و گلی دانه بدرخشند.',
            en: 'A balanced 1:16 ratio (60g per liter) creates silky clarity without heaviness. Pouring slowly in concentric circles allows an even bloom that highlights the bean’s natural sweetness.',
          },
          {
            fa: 'نوشیدن یک تکه شکلات ۷۵٪ تک‌خاستگاه درست پیش از جرعه دوم اسپرسو، لایه‌های پنهان کارامل و فندق را در کام بیدار می‌کند.',
            en: 'Tasting a square of 75% single-origin dark chocolate right before your second sip amplifies roasted cacao and toasted hazelnut nuances on the palate.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-02',
    slug: 'secret-of-artisan-chocolate',
    category: 'chocolate',
    categoryLabel: {
      fa: 'شکلات دست‌ساز',
      en: 'Chocolatier Notes',
    },
    title: {
      fa: 'راز خوشمزگی شکلات دست‌ساز',
      en: 'The Quiet Secret Behind True Artisan Chocolate',
    },
    excerpt: {
      fa: 'از مزارع کاکائوی اکوادور تا سالن تمپرینگ؛ چرا بافت ابریشمی و صدای شکست شکلات مهم است؟',
      en: 'From single-estate Ecuadorian cacao fermentation to stone-conching and precision tempering—what defines unmistakable luxury chocolate.',
    },
    author: {
      fa: 'آوا فرزام',
      en: 'Ava Farzam',
    },
    authorRole: {
      fa: 'شکلات‌ساز ارشد کارگاه ولورا',
      en: 'Master Chocolatier',
    },
    publishedAt: {
      fa: '۱۲ آبان ۱۴۰۴',
      en: 'November 3, 2025',
    },
    readingTime: {
      fa: '۶ دقیقه مطالعه',
      en: '6 min read',
    },
    image: '/src/assets/images/velora_luxury_chocolates_1797189793078.jpg',
    featured: true,
    sections: [
      {
        heading: {
          fa: '۴۸ ساعت کونچینگ و کره کاکائوی خالص',
          en: '48-Hour Stone Conching & Pure Cocoa Butter',
        },
        paragraphs: [
          {
            fa: 'تفاوت یک شکلات صنعتی با شکلات دست‌ساز لورا در نخستین لحظه تماس با زبان آشکار می‌شود. ما هرگز از چربی‌های جایگزین استفاده نمی‌کنیم؛ کره کاکائوی خالص دقیقاً در دمای بدن انسان ذوب می‌شود و حسی خنک و ابریشمی بر جای می‌گذارد.',
            en: 'You recognize artisanal chocolate the second it touches your palate. By relying exclusively on pure cocoa butter—never substitute fats—the chocolate melts cleanly at body temperature with a cool, satin finish.',
          },
          {
            fa: 'سپس نوبت به تمپرینگ دقیق می‌رسد تا بلورهای فرم V شکل بگیرند؛ همان بلورهایی که درخشش آینه‌ای و صدای ترد شکستن شکلات را خلق می‌کنند.',
            en: 'Precision tempering aligns Form V cocoa butter crystals, creating that signature satin sheen and crisp audible snap.',
          },
        ],
        quote: {
          fa: 'شکلات واقعی شتاب را برنمی‌تابد؛ زیبایی‌اش در صبر، دما و احترام به خاستگاه دانه است.',
          en: 'True chocolate refuses haste; its beauty lives in patience, temperature, and respect for origin.',
        },
      },
    ],
  },
  {
    id: 'art-03',
    slug: 'beloved-iranian-souvenirs',
    category: 'souvenirs',
    categoryLabel: {
      fa: 'میراث و سوغات',
      en: 'Iranian Heritage',
    },
    title: {
      fa: 'سوغاتی‌های محبوب ایرانی',
      en: 'Beloved Iranian Souvenirs: Reimagined for Today',
    },
    excerpt: {
      fa: 'مروری بر محبوب‌ترین هدایای اصیل ایران از زعفران خراسان و گز اصفهان تا هنر ماندگار میناکاری.',
      en: 'Exploring timeless culinary and artisanal gifts—from Khorasan saffron and Isfahan pistachio Gaz to hand-enameled Minakari.',
    },
    author: {
      fa: 'سهیل میرزایی',
      en: 'Soheil Mirzaei',
    },
    authorRole: {
      fa: 'پژوهشگر فرهنگ و صنایع‌دستی',
      en: 'Cultural Heritage Curator',
    },
    publishedAt: {
      fa: '۰۴ آبان ۱۴۰۴',
      en: 'October 26, 2025',
    },
    readingTime: {
      fa: '۴ دقیقه مطالعه',
      en: '4 min read',
    },
    image: '/src/assets/images/velora_persian_souvenirs_1797189794871.jpg',
    featured: true,
    sections: [
      {
        heading: {
          fa: 'اصالت در طعم و ظرافت در پیشکش',
          en: 'Authenticity of Flavor Meets Modern Presentation',
        },
        paragraphs: [
          {
            fa: 'سوغات در فرهنگ ایرانی تنها یک خرید یادگاری نیست؛ بخشی از عطر، هنر و مهمان‌نوازی یک سرزمین است که به خانه عزیزان برده می‌شود. زعفران سرگل خراسان، پسته رفسنجان، گلاب کاشان و گز آردی اصفهان هر یک قصه‌ای چند صد ساله دارند.',
            en: 'In Persian culture, a souvenir is never a trivial keepsake—it is a vessel of hospitality carrying the fragrance and artistry of a region into someone’s home.',
          },
          {
            fa: 'در ولورا این گنجینه‌های اصیل را با استانداردهای مدرن بسته‌بندی و محافظت همراه کرده‌ایم تا هم‌سفر شایسته پروازهای بین‌المللی و هدایای رسمی شما باشند.',
            en: 'At VELORA, we pair these heritage treasures with museum-grade presentation boxes designed for effortless international travel and formal gifting.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-04',
    slug: 'luxury-gifting-etiquette',
    category: 'gifting',
    categoryLabel: {
      fa: 'آداب هدیه',
      en: 'Gifting Etiquette',
    },
    title: {
      fa: 'هنر انتخاب هدیه ماندگار و متشخص',
      en: 'The Art of Thoughtful Luxury Gifting',
    },
    excerpt: {
      fa: 'چگونه برای مناسبت‌های رسمی و شخصی، پکیج هدیه‌ای انتخاب کنیم که امضای سلیقه شما باشد.',
      en: 'How to choose curated gift hampers that feel personal, refined, and unforgettable for milestones and corporate occasions.',
    },
    author: {
      fa: 'پریسا نوری',
      en: 'Parisa Nouri',
    },
    authorRole: {
      fa: 'مشاور تشریفات هدیه ولورا',
      en: 'Gifting Concierge Director',
    },
    publishedAt: {
      fa: '۲۴ مهر ۱۴۰۴',
      en: 'October 16, 2025',
    },
    readingTime: {
      fa: '۴ دقیقه مطالعه',
      en: '4 min read',
    },
    image: '/src/assets/images/velora_gift_collection_1797189796384.jpg',
    sections: [
      {
        heading: {
          fa: 'حسی که پیش از گشودن جعبه آغاز می‌شود',
          en: 'The Anticipation Before the Ribbon Unties',
        },
        paragraphs: [
          {
            fa: 'تجربه هدیه گرفتن در همان لحظه لمس روبان ساتن و دیدن مهر مومی آغاز می‌شود. انتخاب ترکیب‌هایی که حواس پنج‌گانه را درگیر کنند—مثل عطر قهوه تازه، لطافت شکلات و یادداشت دست‌نویس—تاثیری عمیق بر جای می‌گذارد.',
            en: 'Gifting begins the moment fingers touch a satin bow and wax seal. Composing sensory pairings—roasted coffee, velvet chocolate, and a handwritten note—turns a gesture into a lasting memory.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-05',
    slug: 'pairing-nuts-and-espresso',
    category: 'lifestyle',
    categoryLabel: {
      fa: 'سبک زندگی لذیذ',
      en: 'Gourmet Lifestyle',
    },
    title: {
      fa: 'هماهنگی طعم‌ها: مغزهای برشته و اسپرسو',
      en: 'Flavor Harmony: Pairing Roasted Nuts with Espresso',
    },
    excerpt: {
      fa: 'راهنمای سرو خوراکی‌های دست‌ساز و آجیل کاراملی در کنار فنجان قهوه عصرانه.',
      en: 'A tasting guide to serving candied citrus peel, honey almonds, and saffron pistachios alongside afternoon espresso.',
    },
    author: {
      fa: 'کیانوش پرتوی',
      en: 'Kianoosh Partovi',
    },
    authorRole: {
      fa: 'سرپرست برشته‌کاری ولورا',
      en: 'Head Roaster, VELORA',
    },
    publishedAt: {
      fa: '۱۲ مهر ۱۴۰۴',
      en: 'October 4, 2025',
    },
    readingTime: {
      fa: '۳ دقیقه مطالعه',
      en: '3 min read',
    },
    image: '/src/assets/images/velora_gourmet_treats_1797189795691.jpg',
    sections: [
      {
        heading: {
          fa: 'تضاد تردی کارامل و کرمای مخملی',
          en: 'Caramelized Crunch Meets Velvety Crema',
        },
        paragraphs: [
          {
            fa: 'در پذیرایی عصرانه، سرو یک برش پوست پرتقال شکلاتی یا چند دانه بادام کاراملی‌شده با نمک دریایی در کنار اسپرسو، اسیدیته قهوه را متعادل کرده و حلاوت میوه‌ای آن را برجسته می‌سازد.',
            en: 'Serving candied dark-chocolate orange peel or sea-salted honey almonds beside a shot of espresso softens roast intensity and elevates citrus aromatics.',
          },
        ],
      },
    ],
  },
  {
    id: 'art-06',
    slug: 'cacao-journey-bean-to-atelier',
    category: 'chocolate',
    categoryLabel: {
      fa: 'سفر کاکائو',
      en: 'Origin Story',
    },
    title: {
      fa: 'از غلاف کاکائو تا جعبه‌های طلایی ولورا',
      en: 'From Cacao Pod to VELORA Gold-Embossed Box',
    },
    excerpt: {
      fa: 'نگاهی نزدیک به فرآیند تخمیر، خشک‌کردن زیر آفتاب و انتخاب دانه‌های ممتاز در کارگاه ما.',
      en: 'An intimate look inside fermentation, sun-drying, and small-batch roasting at our chocolate atelier.',
    },
    author: {
      fa: 'آوا فرزام',
      en: 'Ava Farzam',
    },
    authorRole: {
      fa: 'شکلات‌ساز ارشد کارگاه ولورا',
      en: 'Master Chocolatier',
    },
    publishedAt: {
      fa: '۰۱ مهر ۱۴۰۴',
      en: 'September 23, 2025',
    },
    readingTime: {
      fa: '۵ دقیقه مطالعه',
      en: '5 min read',
    },
    image: '/src/assets/images/velora_hero_showcase_1797189793063.jpg',
    sections: [
      {
        heading: {
          fa: 'احترام به منشأ طبیعی طعم',
          en: 'Honoring the Natural Origin of Flavor',
        },
        paragraphs: [
          {
            fa: 'تنها ۵ درصد از کاکائوی جهان در رده فاین فلیور قرار می‌گیرد؛ همان دانه‌هایی که به جای تلخی ساده، سرشار از نت‌های گل، آجیل و میوه هستند.',
            en: 'Less than 5% of global cacao qualifies as Fine Flavor—rare harvests bursting with floral, nutty, and dried-fruit complexity rather than flat bitterness.',
          },
        ],
      },
    ],
  },
];
