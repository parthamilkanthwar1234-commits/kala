"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import { Product, CartItem } from "../db/types";

interface CartContextType {
  items: CartItem[];
  wishlistIds: string[];
  addToCart: (product: Product, quantity?: number, customisationNote?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  itemsByStore: Record<string, { storeName: string; sellerId: string; items: CartItem[] }>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "hastkala_cart_v1";
const WISHLIST_STORAGE_KEY = "hastkala_wishlist_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        setWishlistIds(JSON.parse(savedWishlist));
      }
    } catch (e) {
      console.error("Failed to load local storage state", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to persist cart", e);
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch (e) {
      console.error("Failed to persist wishlist", e);
    }
  }, [wishlistIds, isHydrated]);

  const addToCart = (product: Product, quantity = 1, customisationNote?: string) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
          customisationNote: customisationNote || next[existingIndex].customisationNote,
        };
        return next;
      }
      return [...prev, { product, quantity, customisationNote }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  const itemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [items]
  );

  // Free shipping on orders over Rs 2,500
  const shippingFee = subtotal === 0 || subtotal >= 2500 ? 0 : 150;
  const total = subtotal + shippingFee;

  // Group items by artisan store
  const itemsByStore = useMemo(() => {
    const grouped: Record<string, { storeName: string; sellerId: string; items: CartItem[] }> =
      {};
    for (const item of items) {
      const storeId = item.product.storeId;
      const storeName = item.product.store?.storeName || "Master Artisan Atelier";
      const sellerId = item.product.store?.sellerId || item.product.storeId;

      if (!grouped[storeId]) {
        grouped[storeId] = {
          storeName,
          sellerId,
          items: [],
        };
      }
      grouped[storeId].items.push(item);
    }
    return grouped;
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        wishlistIds,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        itemCount,
        subtotal,
        shippingFee,
        total,
        itemsByStore,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
