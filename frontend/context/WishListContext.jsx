import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WishListContext = createContext(null);
const STORAGE_KEY = 'webtasks:wishlist';

function readStoredList() {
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

export function WishListProvider({ children }) {
  const [list, setList] = useState(readStoredList);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }, [list]);

  const value = useMemo(() => {
    const isWishListed = (productId) => list.some((item) => item.id === productId);

    const addToWishList = (product) => {
      setList((current) => (current.some((item) => item.id === product.id) ? current : [...current, product]));
    };

    const removeFromWishList = (productId) => {
      setList((current) => current.filter((item) => item.id !== productId));
    };

    const toggleWishList = (product) => {
      setList((current) => {
        const exists = current.some((item) => item.id === product.id);

        if (exists) {
          return current.filter((item) => item.id !== product.id);
        }

        return [...current, product];
      });
    };

    const clearWishList = () => setList([]);

    return {
      list,
      addToWishList,
      removeFromWishList,
      toggleWishList,
      clearWishList,
      isWishListed,
    };
  }, [list]);

  return <WishListContext.Provider value={value}>{children}</WishListContext.Provider>;
}

export function useWishList() {
  const context = useContext(WishListContext);

  if (!context) {
    throw new Error('useWishList must be used within a WishListProvider');
  }

  return context;
}