import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { CartItem } from '../types';
import { PRODUCTS } from '../data/products';

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (productId: string, variantId?: string, quantity?: number, openSlide?: boolean) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  discountCode: string;
  discountPercent: number;
  applyDiscountCode: (code: string) => { valid: boolean; percent: number };
  clearDiscountCode: () => void;
  subtotalToman: number;
  subtotalUsd: number;
  discountToman: number;
  discountUsd: number;
  shippingToman: number;
  shippingUsd: number;
  totalToman: number;
  totalUsd: number;
  freeShippingThresholdToman: number;
  freeShippingThresholdUsd: number;
}

const VALID_CODES: Record<string, number> = {
  VELORA10: 10,
  ELEGANCE15: 15,
  GIFT20: 20,
};

const FREE_THRESHOLD_TOMAN = 2500000;
const FREE_THRESHOLD_USD = 65;
const STANDARD_SHIPPING_TOMAN = 120000;
const STANDARD_SHIPPING_USD = 8;

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('velora_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [discountCode, setDiscountCode] = useState<string>(() => {
    try {
      return localStorage.getItem('velora_discount') || '';
    } catch {
      return '';
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('velora_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('velora_discount', discountCode);
    } catch {
      // ignore
    }
  }, [discountCode]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (productId: string, variantId?: string, quantity = 1, openSlide = true) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const targetVariantId = variantId || product.variants[0]?.id || 'default';

      setItems((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.variantId === targetVariantId
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + quantity),
          };
          return updated;
        }
        return [...prev, { productId, variantId: targetVariantId, quantity }];
      });

      if (openSlide) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  }, []);

  const updateQuantity = useCallback((productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) =>
        prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
      );
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setDiscountCode('');
  }, []);

  const applyDiscountCode = useCallback((code: string) => {
    const clean = code.trim().toUpperCase();
    const percent = VALID_CODES[clean] || 0;
    if (percent > 0) {
      setDiscountCode(clean);
      return { valid: true, percent };
    }
    return { valid: false, percent: 0 };
  }, []);

  const clearDiscountCode = useCallback(() => {
    setDiscountCode('');
  }, []);

  const discountPercent = VALID_CODES[discountCode] || 0;

  const totals = useMemo(() => {
    let subtotalToman = 0;
    let subtotalUsd = 0;
    let itemCount = 0;

    for (const item of items) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) continue;
      const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
      const unitToman = variant ? variant.priceToman : product.priceToman;
      const unitUsd = variant ? variant.priceUsd : product.priceUsd;
      subtotalToman += unitToman * item.quantity;
      subtotalUsd += unitUsd * item.quantity;
      itemCount += item.quantity;
    }

    const discountToman = Math.round((subtotalToman * discountPercent) / 100);
    const discountUsd = Math.round((subtotalUsd * discountPercent) / 100);
    const afterDiscountToman = Math.max(0, subtotalToman - discountToman);
    const afterDiscountUsd = Math.max(0, subtotalUsd - discountUsd);

    const shippingToman =
      itemCount === 0 || afterDiscountToman >= FREE_THRESHOLD_TOMAN ? 0 : STANDARD_SHIPPING_TOMAN;
    const shippingUsd =
      itemCount === 0 || afterDiscountUsd >= FREE_THRESHOLD_USD ? 0 : STANDARD_SHIPPING_USD;

    const totalToman = afterDiscountToman + shippingToman;
    const totalUsd = afterDiscountUsd + shippingUsd;

    return {
      itemCount,
      subtotalToman,
      subtotalUsd,
      discountToman,
      discountUsd,
      shippingToman,
      shippingUsd,
      totalToman,
      totalUsd,
    };
  }, [items, discountPercent]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        discountCode,
        discountPercent,
        applyDiscountCode,
        clearDiscountCode,
        freeShippingThresholdToman: FREE_THRESHOLD_TOMAN,
        freeShippingThresholdUsd: FREE_THRESHOLD_USD,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
