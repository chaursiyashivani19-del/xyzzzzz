import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { FRAGRANCES, Fragrance } from '@/data/fragrances';

export interface CartItem {
  fragranceId: string;
  sku: string;
  sizeMl: number;
  price: number;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (fragranceId: string, sizeMl: number, quantity?: number) => void;
  updateQuantity: (sku: string, quantity: number) => void;
  removeFromCart: (sku: string) => void;
  clearCart: () => void;
  toggleWishlist: (fragranceId: string) => void;
  isWishlisted: (fragranceId: string) => boolean;
  cartCount: number;
  subtotal: number;
  getFragrance: (id: string) => Fragrance | undefined;
  activeShowcaseId: string;
  setActiveShowcaseId: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'noctivere_cart_v1';
const WISHLIST_STORAGE_KEY = 'noctivere_wishlist_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeShowcaseId, setActiveShowcaseId] = useState<string>(FRAGRANCES[0].id);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const getFragrance = (id: string) => FRAGRANCES.find((f) => f.id === id);

  const addToCart = (fragranceId: string, sizeMl: number, quantity = 1) => {
    const fragrance = getFragrance(fragranceId);
    if (!fragrance) return;
    const sizeObj = fragrance.sizes.find((s) => s.ml === sizeMl) ?? fragrance.sizes[0];

    setCart((prev) => {
      const existing = prev.find((item) => item.sku === sizeObj.sku);
      if (existing) {
        return prev.map((item) =>
          item.sku === sizeObj.sku
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          fragranceId,
          sku: sizeObj.sku,
          sizeMl: sizeObj.ml,
          price: sizeObj.price,
          quantity: Math.max(1, Math.min(10, quantity)),
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (sku: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(sku);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.sku === sku ? { ...item, quantity: Math.min(10, quantity) } : item
      )
    );
  };

  const removeFromCart = (sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (fragranceId: string) => {
    setWishlist((prev) =>
      prev.includes(fragranceId)
        ? prev.filter((id) => id !== fragranceId)
        : [...prev, fragranceId]
    );
  };

  const isWishlisted = (fragranceId: string) => wishlist.includes(fragranceId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        cartCount,
        subtotal,
        getFragrance,
        activeShowcaseId,
        setActiveShowcaseId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
