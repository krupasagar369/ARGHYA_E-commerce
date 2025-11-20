import React from 'react';

/**
 * Custom Hook: useCart
 * Manages shopping cart state
 */
export function useCart() {
  const [items, setItems] = React.useState([]);
  const [total, setTotal] = React.useState(0);

  const addItem = React.useCallback((item) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(i => i.productId === item.productId);

      if (existingItem) {
        return prevItems.map(i =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }

      return [...prevItems, item];
    });
  }, []);

  const removeItem = React.useCallback((productId) => {
    setItems(prevItems => prevItems.filter(i => i.productId !== productId));
  }, []);

  const updateQuantity = React.useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(i =>
        i.productId === productId ? { ...i, quantity } : i
      )
    );
  }, [removeItem]);

  const clearCart = React.useCallback(() => {
    setItems([]);
  }, []);

  // Calculate total
  React.useEffect(() => {
    const newTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(newTotal);
  }, [items]);

  return {
    items,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    itemCount: items.length,
  };
}
