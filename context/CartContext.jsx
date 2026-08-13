'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext({});

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const savedCart = typeof window !== 'undefined' ? localStorage.getItem('lucky_crown_cart') : null;
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart from storage:', e);
      }
    }
  }, []);

  const saveCart = (newItems) => {
    setItems(newItems);
    if (typeof window !== 'undefined') {
      localStorage.setItem('lucky_crown_cart', JSON.stringify(newItems));
    }
  };

  const addToCart = (scheme, quantity = 1) => {
    const existingIndex = items.findIndex((i) => i.schemeId === scheme.id);
    let newItems = [...items];

    const currentQty = existingIndex > -1 ? newItems[existingIndex].quantity : 0;
    const allowedMax = Math.min(scheme.max_entries_per_order || 10, 10);
    const newQty = Math.min(currentQty + quantity, allowedMax);

    if (existingIndex > -1) {
      newItems[existingIndex].quantity = newQty;
    } else {
      newItems.push({
        schemeId: scheme.id,
        slug: scheme.slug,
        title: scheme.title,
        tierName: scheme.tier_name,
        price: Number(scheme.entry_price),
        image: scheme.prize_image_url,
        prizeDescription: scheme.prize_description,
        drawDate: scheme.draw_date,
        quantity: Math.min(quantity, allowedMax),
        maxEntries: allowedMax,
      });
    }

    saveCart(newItems);
  };

  const updateQuantity = (schemeId, quantity) => {
    let newItems = items
      .map((item) => {
        if (item.schemeId === schemeId) {
          const maxAllowed = item.maxEntries || 10;
          const validQty = Math.max(1, Math.min(quantity, maxAllowed));
          return { ...item, quantity: validQty };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    saveCart(newItems);
  };

  const removeFromCart = (schemeId) => {
    const newItems = items.filter((item) => item.schemeId !== schemeId);
    saveCart(newItems);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalEntries = items.reduce((sum, item) => sum + item.quantity, 0);
  const charges = 0.0; // Transparent zero hidden charges
  const totalAmount = subtotal + charges;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        totalEntries,
        charges,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
