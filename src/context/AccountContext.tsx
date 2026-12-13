import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Address, OrderRecord, UserProfile } from '../types';

interface AccountContextValue {
  user: UserProfile;
  orders: OrderRecord[];
  lastOrder: OrderRecord | null;
  recentSearches: string[];
  recentlyViewedIds: string[];
  login: (email: string, fullName?: string) => void;
  register: (fullName: string, email: string, phone: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<Pick<UserProfile, 'fullName' | 'email' | 'phone'>>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  recordOrder: (order: OrderRecord) => void;
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  trackViewedProduct: (productId: string) => void;
}

const DEFAULT_USER: UserProfile = {
  isLoggedIn: false,
  fullName: 'نیلوفر بهرامی',
  email: 'niloofar@velora-guest.com',
  phone: '09123456789',
  memberSince: '۱۴۰۳',
  addresses: [
    {
      id: 'addr-1',
      label: 'منزل — فرشته',
      fullName: 'نیلوفر بهرامی',
      phone: '09123456789',
      province: 'تهران',
      city: 'تهران',
      postalCode: '1965814321',
      addressLine: 'خیابان فرشته، خیابان بیدار، پلاک ۱۲، واحد ۴',
      isDefault: true,
    },
  ],
};

const SAMPLE_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'VLR-84921',
    createdAt: '2025-11-04T14:20:00Z',
    status: 'delivered',
    items: [
      {
        productId: 'vel-01',
        name: { fa: 'جعبه شکلات لوکس ولورا', en: 'VELORA Signature Chocolate Box' },
        variantLabel: { fa: 'جعبه ۲۴ عددی (۴۲۰ گرم)', en: '24 Pieces (420g)' },
        quantity: 1,
        unitPriceToman: 2990000,
        unitPriceUsd: 58,
        image: '/src/assets/images/velora_luxury_chocolates_1797189793078.jpg',
      },
      {
        productId: 'vel-03',
        name: { fa: 'قهوه اسپرسو ممتاز ولورا', en: 'VELORA Reserve Espresso Blend' },
        variantLabel: { fa: 'دانه کامل (۲۵۰ گرم)', en: 'Whole Bean (250g)' },
        quantity: 1,
        unitPriceToman: 1690000,
        unitPriceUsd: 32,
        image: '/src/assets/images/velora_specialty_coffee_1797189793757.jpg',
      },
    ],
    subtotalToman: 4680000,
    subtotalUsd: 90,
    discountToman: 0,
    discountUsd: 0,
    shippingToman: 0,
    shippingUsd: 0,
    totalToman: 4680000,
    totalUsd: 90,
    shippingMethod: 'concierge',
    customer: {
      fullName: 'نیلوفر بهرامی',
      phone: '09123456789',
      email: 'niloofar@velora-guest.com',
      province: 'تهران',
      city: 'تهران',
      postalCode: '1965814321',
      address: 'خیابان فرشته، خیابان بیدار، پلاک ۱۲، واحد ۴',
    },
  },
];

const AccountContext = createContext<AccountContextValue | undefined>(undefined);

export const AccountProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem('velora_user');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return DEFAULT_USER;
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem('velora_orders');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SAMPLE_ORDERS;
  });

  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() => {
    try {
      const raw = localStorage.getItem('velora_last_order');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return null;
  });

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('velora_recent_searches');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return ['شکلات تلخ', 'پک هدیه', 'قهوه عربیکا', 'زعفران'];
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('velora_recently_viewed');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return ['vel-01', 'vel-03', 'vel-05'];
  });

  useEffect(() => {
    try {
      localStorage.setItem('velora_user', JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('velora_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (lastOrder) localStorage.setItem('velora_last_order', JSON.stringify(lastOrder));
    } catch {
      // ignore
    }
  }, [lastOrder]);

  useEffect(() => {
    try {
      localStorage.setItem('velora_recent_searches', JSON.stringify(recentSearches));
    } catch {
      // ignore
    }
  }, [recentSearches]);

  useEffect(() => {
    try {
      localStorage.setItem('velora_recently_viewed', JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore
    }
  }, [recentlyViewedIds]);

  const login = useCallback((email: string, fullName?: string) => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      email,
      fullName: fullName || prev.fullName,
    }));
  }, []);

  const register = useCallback((fullName: string, email: string, phone: string) => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      fullName,
      email,
      phone,
    }));
  }, []);

  const logout = useCallback(() => {
    setUser((prev) => ({ ...prev, isLoggedIn: false }));
  }, []);

  const updateProfile = useCallback(
    (data: Partial<Pick<UserProfile, 'fullName' | 'email' | 'phone'>>) => {
      setUser((prev) => ({ ...prev, ...data }));
    },
    []
  );

  const addAddress = useCallback((address: Omit<Address, 'id'>) => {
    setUser((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        { ...address, id: `addr-${Date.now()}` },
      ],
    }));
  }, []);

  const removeAddress = useCallback((id: string) => {
    setUser((prev) => ({
      ...prev,
      addresses: prev.addresses.filter((a) => a.id !== id),
    }));
  }, []);

  const recordOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
  }, []);

  const addSearchHistory = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t !== clean)].slice(0, 6));
  }, []);

  const clearSearchHistory = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const trackViewedProduct = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  }, []);

  return (
    <AccountContext.Provider
      value={{
        user,
        orders,
        lastOrder,
        recentSearches,
        recentlyViewedIds,
        login,
        register,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
        recordOrder,
        addSearchHistory,
        clearSearchHistory,
        trackViewedProduct,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export function useAccount(): AccountContextValue {
  const ctx = useContext(AccountContext);
  if (!ctx) {
    throw new Error('useAccount must be used within AccountProvider');
  }
  return ctx;
}
