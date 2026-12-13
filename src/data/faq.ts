import { BilingualText } from '../types';

export interface FaqItem {
  id: string;
  category: 'ordering' | 'payment' | 'shipping' | 'returns' | 'quality' | 'gifting';
  question: BilingualText;
  answer: BilingualText;
}

export const FAQ_CATEGORIES: { key: FaqItem['category']; label: BilingualText }[] = [
  { key: 'ordering', label: { fa: 'ثبت سفارش', en: 'Ordering' } },
  { key: 'payment', label: { fa: 'پرداخت و امنیت', en: 'Payment' } },
  { key: 'shipping', label: { fa: 'ارسال و تحویل', en: 'Shipping' } },
  { key: 'returns', label: { fa: 'بازگشت و ضمانت', en: 'Returns' } },
  { key: 'quality', label: { fa: 'کیفیت و تازگی', en: 'Product Quality' } },
  { key: 'gifting', label: { fa: 'بسته‌بندی هدیه', en: 'Gift Packaging' } },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'ordering',
    question: {
      fa: 'چگونه می‌توانم سفارش خود را در ولورا ثبت کنم؟',
      en: 'How do I place an order on VELORA?',
    },
    answer: {
      fa: 'محصولات مورد نظر خود را به سبد خرید اضافه کنید، وارد صفحه تسویه حساب شوید و با وارد کردن اطلاعات تماس و نشانی، روش ارسال دلخواه را انتخاب نمایید. حتی بدون ثبت‌نام قبلی نیز می‌توانید سفارش خود را نهایی کنید.',
      en: 'Simply add your chosen items to the shopping bag, proceed to checkout, enter your delivery information, and select your preferred shipping tier. Guest checkout is available alongside member accounts.',
    },
  },
  {
    id: 'faq-2',
    category: 'ordering',
    question: {
      fa: 'آیا امکان سفارش سازمانی و تیراژ بالا وجود دارد؟',
      en: 'Do you accept bespoke corporate or bulk gift orders?',
    },
    answer: {
      fa: 'بله؛ بخش هدایای سازمانی ولورا بسته‌های سفارشی با درج لوگو و پیام اختصاصی شما را برای حداقل ۱۰ پک به بالا با ارسال مستقیم به آدرس‌های متعدد آماده می‌کند.',
      en: 'Yes. Our Corporate Concierge prepares customized hampers with gold-foiled company monograms starting from 10 boxes, including multi-address dispatch.',
    },
  },
  {
    id: 'faq-3',
    category: 'payment',
    question: {
      fa: 'چه روش‌های پرداختی پشتیبانی می‌شوند؟',
      en: 'Which payment methods are supported?',
    },
    answer: {
      fa: 'درگاه بانکی امن شاپرک برای تمام کارت‌های عضو شتاب و همچنین امکان پرداخت در محل در شهر تهران برای سفارش‌های منتخب پشتیبانی می‌شود.',
      en: 'Secure online gateway payments, major debit/credit cards, and local express cash-on-delivery in select metropolitan areas are supported.',
    },
  },
  {
    id: 'faq-4',
    category: 'shipping',
    question: {
      fa: 'ارسال شکلات‌ها در فصل گرم چگونه انجام می‌شود؟',
      en: 'How are chocolates protected during warm weather delivery?',
    },
    answer: {
      fa: 'تمام سفارش‌های شکلات در پک‌های ایزوله حرارتی به همراه ژل سرد استاندارد ارسال می‌شوند تا بافت مخملی و ظاهر شکلات‌ها در مسیر کاملاً دست‌نخورده بماند.',
      en: 'All chocolate parcels ship inside insulated thermal liners with food-safe cold packs to ensure your truffles and bars arrive in pristine studio condition.',
    },
  },
  {
    id: 'faq-5',
    category: 'shipping',
    question: {
      fa: 'زمان تحویل سفارش در تهران و سایر شهرها چقدر است؟',
      en: 'What are the estimated delivery timelines?',
    },
    answer: {
      fa: 'در تهران سفارش‌های ثبت‌شده پیش از ساعت ۱۴ همان روز و یا حداکثر طی ۲۴ ساعت با پیک ویژه ولورا تحویل می‌شوند. ارسال به سراسر کشور ۲ تا ۴ روز کاری زمان می‌برد.',
      en: 'Same-day or next-day concierge courier delivery within Tehran, and 2–4 business days nationwide via insured temperature-safe express courier.',
    },
  },
  {
    id: 'faq-6',
    category: 'returns',
    question: {
      fa: 'اگر بسته‌بندی در مسیر آسیب ببیند چه شرایطی دارد؟',
      en: 'What if an item arrives damaged during transit?',
    },
    answer: {
      fa: 'تمامی بسته‌های ولورا دارای ضمانت ۱۰۰٪ سلامت فیزیکی هستند. در صورت هرگونه آسیب‌دیدگی احتمالی، تا ۲۴ ساعت پس از تحویل تصویر بسته را ارسال کنید تا بدون هزینه مجدد جایگزین شود.',
      en: 'Every VELORA order is covered by our 100% pristine arrival guarantee. Contact us within 24 hours with a photo and we will dispatch a complimentary replacement immediately.',
    },
  },
  {
    id: 'faq-7',
    category: 'quality',
    question: {
      fa: 'دانه‌های قهوه چه زمانی برشته‌کاری می‌شوند؟',
      en: 'How fresh are the roasted coffee beans?',
    },
    answer: {
      fa: 'برشته‌کاری قهوه‌های ولورا به صورت هفتگی در کارگاه اختصاصی انجام می‌شود و تاریخ دقیق رست روی هر بسته درج می‌گردد.',
      en: 'Our specialty coffees are roasted fresh every week in small batches, with the exact roast date stamped on every valve pouch.',
    },
  },
  {
    id: 'faq-8',
    category: 'gifting',
    question: {
      fa: 'آیا می‌توانم متن دلخواه روی کارت هدیه بنویسم؟',
      en: 'Can I include a personalized gift message?',
    },
    answer: {
      fa: 'بله؛ در سبد خرید یا صفحه تسویه حساب می‌توانید پیام خود را وارد کنید تا با خط خوش و پاکت موم‌مهر طلایی همراه بسته ارسال شود (فاکتور قیمت نیز داخل بسته هدیه قرار نمی‌گیرد).',
      en: 'Yes. Add your custom message in the cart or checkout—we print it on heavyweight ivory cardstock sealed with our gold wax stamp and omit price receipts.',
    },
  },
];
