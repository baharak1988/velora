export type Language = 'fa' | 'en';
export type Direction = 'rtl' | 'ltr';

export type CategorySlug =
  | 'chocolate'
  | 'coffee'
  | 'souvenirs'
  | 'gifts'
  | 'gourmet';

export interface BilingualText {
  fa: string;
  en: string;
}

export interface ProductVariant {
  id: string;
  label: BilingualText;
  priceToman: number;
  priceUsd: number;
  weight?: string;
}

export interface ProductReview {
  id: string;
  author: BilingualText;
  rating: number;
  date: BilingualText;
  comment: BilingualText;
}

export interface ProductSpec {
  label: BilingualText;
  value: BilingualText;
}

export interface Product {
  id: string;
  slug: string;
  category: CategorySlug;
  productType: 'artisan' | 'single-origin' | 'heritage' | 'curated-box' | 'reserve';
  brand: 'VELORA Atelier' | 'VELORA Roast' | 'VELORA Heritage';
  name: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  priceToman: number;
  priceUsd: number;
  originalPriceToman?: number;
  originalPriceUsd?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  isNew?: boolean;
  occasionTags?: ('corporate' | 'wedding' | 'birthday' | 'nowruz' | 'thank-you')[];
  recipientTags?: ('vip' | 'family' | 'colleague' | 'partner')[];
  giftType?: 'box' | 'hamper' | 'personalized' | 'seasonal';
  image: string;
  imageFocus?: string;
  gallery: {
    src: string;
    focus?: string;
    caption: BilingualText;
  }[];
  variants: ProductVariant[];
  ingredients: BilingualText;
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: BilingualText;
  shortTagline: BilingualText;
  heroTitle: BilingualText;
  heroSubtitle: BilingualText;
  description: BilingualText;
  storyHighlight: BilingualText;
  tastingNotes: BilingualText[];
  image: string;
  heroImage: string;
  accentLabel: BilingualText;
}

export interface ArticleSection {
  heading: BilingualText;
  paragraphs: BilingualText[];
  quote?: BilingualText;
}

export interface Article {
  id: string;
  slug: string;
  category: 'coffee' | 'chocolate' | 'souvenirs' | 'gifting' | 'lifestyle';
  categoryLabel: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  author: BilingualText;
  authorRole: BilingualText;
  publishedAt: BilingualText;
  readingTime: BilingualText;
  image: string;
  imageFocus?: string;
  featured?: boolean;
  sections: ArticleSection[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  giftNote?: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  province: string;
  city: string;
  postalCode: string;
  addressLine: string;
  isDefault?: boolean;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: 'confirmed' | 'preparing' | 'shipped' | 'delivered';
  items: {
    productId: string;
    name: BilingualText;
    variantLabel: BilingualText;
    quantity: number;
    unitPriceToman: number;
    unitPriceUsd: number;
    image: string;
  }[];
  subtotalToman: number;
  subtotalUsd: number;
  discountToman: number;
  discountUsd: number;
  shippingToman: number;
  shippingUsd: number;
  totalToman: number;
  totalUsd: number;
  shippingMethod: 'express' | 'standard' | 'concierge';
  customer: {
    fullName: string;
    phone: string;
    email: string;
    province: string;
    city: string;
    postalCode: string;
    address: string;
    notes?: string;
  };
}

export interface UserProfile {
  isLoggedIn: boolean;
  fullName: string;
  email: string;
  phone: string;
  memberSince: string;
  addresses: Address[];
}
