import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'webtasks:cart';

function readStoredCart() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartList, setCartList] = useState(readStoredCart);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartList));
  }, [cartList]);

  const value = useMemo(() => {
    const itemsCount = cartList.reduce((total, item) => total + item.quantity, 0);

    const addToCart = (product) => {
      setCartList((current) => {
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          );
        }

        return [...current, { ...product, quantity: 1 }];
      });
    };

    const removeFromCart = (productId) => {
      setCartList((current) => current.filter((item) => item.id !== productId));
    };

    const updateQuantity = (productId, quantity) => {
      const nextQuantity = Math.max(1, Number(quantity) || 1);

      setCartList((current) =>
        current.map((item) => (item.id === productId ? { ...item, quantity: nextQuantity } : item)),
      );
    };

    const clearCart = () => setCartList([]);

    return {
      cartList,
      itemsCount,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    };
  }, [cartList]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}