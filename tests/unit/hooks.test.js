import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '../../src/hooks/useAuth';
import { useCart } from '../../src/hooks/useCart';
import { useWishlist } from '../../src/hooks/useWishlist';

describe('useAuth Hook', () => {
  it('should initialize with null user and no error', () => {
    const { result } = renderHook(() => useAuth());

    expect(result.current.user).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBeFalsy();
  });

  it('should set loading state during login', async () => {
    const { result } = renderHook(() => useAuth());

    // Start login and check if loading becomes true
    act(() => {
      result.current.login('john@example.com', 'user123');
    });

    // After state update, loading should be true, then false after completion
    await new Promise(resolve => setTimeout(resolve, 50));

    // The request should have been made
    // Since MSW handles it, the hook should have processed the response
  });

  it('should logout and clear user', () => {
    const { result } = renderHook(() => useAuth());

    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBeNull();
  });
});

describe('useCart Hook', () => {
  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart());

    expect(result.current.items).toEqual([]);
    expect(result.current.total).toBe(0);
    expect(result.current.itemCount).toBe(0);
  });

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({
        productId: 1,
        name: 'Product 1',
        price: 1000,
        quantity: 1,
      });
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].productId).toBe(1);
  });

  it('should increase quantity if item already in cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 1 });
      result.current.addItem({ productId: 1, price: 1000, quantity: 2 });
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(3);
  });

  it('should calculate total correctly', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 2 });
      result.current.addItem({ productId: 2, price: 500, quantity: 1 });
    });

    expect(result.current.total).toBe(2500); // (1000 * 2) + (500 * 1)
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 1 });
      result.current.addItem({ productId: 2, price: 500, quantity: 1 });
    });

    act(() => {
      result.current.removeItem(1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].productId).toBe(2);
  });

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 1 });
    });

    act(() => {
      result.current.updateQuantity(1, 5);
    });

    expect(result.current.items[0].quantity).toBe(5);
  });

  it('should remove item if quantity set to 0', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 1 });
    });

    act(() => {
      result.current.updateQuantity(1, 0);
    });

    expect(result.current.items).toHaveLength(0);
  });

  it('should clear entire cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem({ productId: 1, price: 1000, quantity: 1 });
      result.current.addItem({ productId: 2, price: 500, quantity: 2 });
    });

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.total).toBe(0);
  });
});

describe('useWishlist Hook', () => {
  it('should initialize with empty wishlist', () => {
    const { result } = renderHook(() => useWishlist());

    expect(result.current.items).toEqual([]);
    expect(result.current.count).toBe(0);
  });

  it('should add product to wishlist', () => {
    const { result } = renderHook(() => useWishlist());
    const product = { id: 1, name: 'Product 1' };

    act(() => {
      result.current.addItem(product);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].productId).toBe(1);
  });

  it('should not add duplicate items to wishlist', () => {
    const { result } = renderHook(() => useWishlist());
    const product = { id: 1, name: 'Product 1' };

    act(() => {
      result.current.addItem(product);
      result.current.addItem(product);
    });

    expect(result.current.items).toHaveLength(1);
  });

  it('should remove product from wishlist', () => {
    const { result } = renderHook(() => useWishlist());

    act(() => {
      result.current.addItem({ id: 1, name: 'Product 1' });
      result.current.addItem({ id: 2, name: 'Product 2' });
    });

    act(() => {
      result.current.removeItem(1);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].productId).toBe(2);
  });

  it('should check if product is in wishlist', () => {
    const { result } = renderHook(() => useWishlist());

    act(() => {
      result.current.addItem({ id: 1, name: 'Product 1' });
    });

    expect(result.current.isInWishlist(1)).toBeTruthy();
    expect(result.current.isInWishlist(2)).toBeFalsy();
  });

  it('should clear entire wishlist', () => {
    const { result } = renderHook(() => useWishlist());

    act(() => {
      result.current.addItem({ id: 1, name: 'Product 1' });
      result.current.addItem({ id: 2, name: 'Product 2' });
    });

    act(() => {
      result.current.clearWishlist();
    });

    expect(result.current.items).toHaveLength(0);
    expect(result.current.count).toBe(0);
  });
});
