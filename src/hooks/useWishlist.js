import React from 'react';

/**
 * Custom Hook: useWishlist
 * Manages wishlist state
 */
export function useWishlist() {
  const [items, setItems] = React.useState([]);

  const addItem = React.useCallback((product) => {
    setItems(prevItems => {
      const exists = prevItems.find(i => i.productId === product.id);
      if (exists) return prevItems;
      return [...prevItems, { productId: product.id, product }];
    });
  }, []);

  const removeItem = React.useCallback((productId) => {
    setItems(prevItems => prevItems.filter(i => i.productId !== productId));
  }, []);

  const isInWishlist = React.useCallback((productId) => {
    return items.some(i => i.productId === productId);
  }, [items]);

  const clearWishlist = React.useCallback(() => {
    setItems([]);
  }, []);

  return {
    items,
    addItem,
    removeItem,
    isInWishlist,
    clearWishlist,
    count: items.length,
  };
}
