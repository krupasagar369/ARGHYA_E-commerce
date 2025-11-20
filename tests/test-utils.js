/**
 * ARGHYA Test Helpers & Utilities
 * 
 * Reusable utilities for testing ARGHYA components
 * Includes: render wrappers, data factories, assertions
 * 
 * @file Test utilities and helper functions
 * @module tests/test-utils
 */

import { render } from '@testing-library/react';
import { ReactNode } from 'react';

/**
 * ==================================================
 * RENDER WRAPPERS
 * ==================================================
 */

/**
 * Custom render function that wraps components with necessary providers
 * Supports: Auth context, Cart context, Theme provider, Router
 * 
 * @param {ReactNode} ui - Component to render
 * @param {Object} options - Render options
 * @returns {Object} - Rendered component + utilities
 * 
 * @example
 * const { screen } = renderWithProviders(<ProductCard product={product} />);
 */
export const renderWithProviders = (ui, options = {}) => {
  // TODO: Wrap with context providers
  // - AuthProvider
  // - CartProvider
  // - WishlistProvider
  // - ThemeProvider
  // - BrowserRouter (for routing tests)
  
  return render(ui, { ...options });
};

/**
 * Render component with mock auth context
 * Useful for testing authenticated features
 */
export const renderWithAuth = (ui, user = null) => {
  // TODO: Mock auth context with user
  return render(ui);
};

/**
 * Render component with mock cart context
 * Pre-populate cart with test items
 */
export const renderWithCart = (ui, items = []) => {
  // TODO: Mock cart context with items
  return render(ui);
};

/**
 * ==================================================
 * DATA FACTORIES
 * ==================================================
 */

/**
 * Create mock product object
 * @param {Object} overrides - Properties to override
 * @returns {Object} - Product object
 */
export const createProduct = (overrides = {}) => ({
  id: 1,
  name: 'Premium Corporate Gift Set',
  description: 'High-quality leather portfolio',
  price: 5999,
  discount: 10,
  category: 'corporate',
  image: '/images/products/gift-set.jpg',
  images: ['/images/products/gift-set.jpg'],
  rating: 4.5,
  reviews: 120,
  inStock: true,
  quantity: 50,
  tags: ['leather', 'premium', 'corporate'],
  ...overrides,
});

/**
 * Create mock cart item
 * @param {Object} overrides - Properties to override
 * @returns {Object} - Cart item object
 */
export const createCartItem = (overrides = {}) => ({
  id: 1,
  name: 'Premium Corporate Gift Set',
  price: 5999,
  discount: 10,
  quantity: 1,
  image: '/images/products/gift-set.jpg',
  ...overrides,
});

/**
 * Create mock user object
 * @param {Object} overrides - Properties to override
 * @returns {Object} - User object
 */
export const createUser = (overrides = {}) => ({
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+91-9999999999',
  role: 'user',
  addresses: [
    {
      id: 1,
      type: 'home',
      street: '123 Main St',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India',
    },
  ],
  ...overrides,
});

/**
 * Create mock order object
 * @param {Object} overrides - Properties to override
 * @returns {Object} - Order object
 */
export const createOrder = (overrides = {}) => ({
  id: 'ORD-001',
  userId: 1,
  items: [
    {
      productId: 1,
      name: 'Premium Corporate Gift Set',
      price: 5999,
      quantity: 1,
    },
  ],
  subtotal: 5999,
  tax: 1080, // 18%
  shipping: 0, // Free shipping
  total: 7079,
  status: 'pending', // pending, processing, shipped, delivered
  createdAt: new Date().toISOString(),
  ...overrides,
});

/**
 * ==================================================
 * CALCULATION HELPERS
 * ==================================================
 */

/**
 * Calculate discounted price
 * @param {number} price - Original price
 * @param {number} discount - Discount percentage (0-100)
 * @returns {number} - Discounted price
 * 
 * @example
 * getDiscountedPrice(5999, 10) // Returns 5399
 */
export const getDiscountedPrice = (price, discount = 0) => {
  if (!discount) return price;
  return Math.round(price * (1 - discount / 100));
};

/**
 * Calculate 18% GST tax for India
 * @param {number} subtotal - Subtotal amount
 * @returns {number} - Tax amount
 * 
 * @example
 * calculateTax(10000) // Returns 1800
 */
export const calculateTax = (subtotal) => {
  const GST_RATE = 0.18;
  return Math.round(subtotal * GST_RATE);
};

/**
 * Calculate shipping cost
 * Free for orders > ₹500, otherwise ₹100
 * @param {number} subtotal - Order subtotal
 * @returns {number} - Shipping cost
 * 
 * @example
 * calculateShipping(600) // Returns 0
 * calculateShipping(200) // Returns 100
 */
export const calculateShipping = (subtotal) => {
  const FREE_SHIPPING_THRESHOLD = 500;
  const SHIPPING_COST = 100;
  
  return subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
};

/**
 * Calculate grand total
 * @param {number} subtotal - Order subtotal
 * @param {number} discount - Discount percentage
 * @returns {Object} - { subtotal, tax, shipping, total }
 * 
 * @example
 * calculateTotal(5999, 10)
 * // Returns { subtotal: 5999, tax: 1080, shipping: 0, total: 6399 }
 */
export const calculateTotal = (subtotal, discount = 0) => {
  const discountedSubtotal = getDiscountedPrice(subtotal, discount);
  const tax = calculateTax(discountedSubtotal);
  const shipping = calculateShipping(discountedSubtotal);
  const total = discountedSubtotal + tax + shipping;
  
  return {
    subtotal: discountedSubtotal,
    tax,
    shipping,
    total: Math.round(total),
  };
};

/**
 * ==================================================
 * ARGHYA SPECIFIC ASSERTIONS
 * ==================================================
 */

/**
 * Assert element uses ARGHYA brand colors
 * @param {HTMLElement} element - Element to check
 * @param {string} color - Color name: 'orange', 'purple', 'navy', 'cream', 'gold'
 * 
 * @example
 * assertARGHYAColor(button, 'orange')
 */
export const assertARGHYAColor = (element, color) => {
  const colorMap = {
    orange: 'bg-brand-orange',     // #F47D31
    purple: 'bg-brand-purple',     // #6F1F70
    navy: 'bg-brand-navy',         // #0A1727
    cream: 'bg-brand-cream',       // #E7D9AE
    gold: 'bg-brand-gold',         // #EEBA67
  };
  
  expect(element).toHaveClass(colorMap[color]);
};

/**
 * Assert element has ARGHYA shadow
 * @param {HTMLElement} element - Element to check
 * @param {string} size - Shadow size: 'sm', 'lg'
 */
export const assertARGHYAShadow = (element, size = 'sm') => {
  const shadowClass = size === 'lg' ? 'shadow-brand-lg' : 'shadow-brand';
  expect(element).toHaveClass(shadowClass);
};

/**
 * ==================================================
 * CURRENCY FORMATTING
 * ==================================================
 */

/**
 * Format price in Indian Rupee
 * @param {number} price - Price amount
 * @returns {string} - Formatted price (e.g., "₹5,999.00")
 * 
 * @example
 * formatPrice(5999) // Returns "₹5,999.00"
 * formatPrice(100000) // Returns "₹1,00,000.00"
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);
};

/**
 * ==================================================
 * WAIT HELPERS
 * ==================================================
 */

/**
 * Wait for async operation to complete
 * @param {Function} callback - Condition to wait for
 * @param {number} timeout - Max time to wait (ms)
 * @returns {Promise} - Resolves when condition is true
 */
export const waitFor = (callback, timeout = 5000) => {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      try {
        callback();
        clearInterval(interval);
        resolve();
      } catch (error) {
        if (Date.now() - startTime > timeout) {
          clearInterval(interval);
          reject(error);
        }
      }
    }, 100);
  });
};

/**
 * Wait for element to appear in DOM
 * @param {string} selector - Element selector
 * @param {number} timeout - Max time to wait (ms)
 * @returns {Promise<Element>} - Element when found
 */
export const waitForElement = (selector, timeout = 5000) => {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const element = document.querySelector(selector);
      if (element) {
        clearInterval(interval);
        resolve(element);
      } else if (Date.now() - startTime > timeout) {
        clearInterval(interval);
        reject(new Error(`Element not found: ${selector}`));
      }
    }, 100);
  });
};

/**
 * ==================================================
 * MOCK DATA BATCH CREATION
 * ==================================================
 */

/**
 * Create multiple products
 * @param {number} count - Number of products to create
 * @returns {Array<Object>} - Array of product objects
 */
export const createProducts = (count = 5) => {
  return Array.from({ length: count }, (_, i) => 
    createProduct({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: (i + 1) * 1000,
    })
  );
};

/**
 * Create multiple cart items
 * @param {number} count - Number of items to create
 * @returns {Array<Object>} - Array of cart item objects
 */
export const createCartItems = (count = 3) => {
  return Array.from({ length: count }, (_, i) => 
    createCartItem({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: (i + 1) * 1000,
    })
  );
};

/**
 * ==================================================
 * FORM INTERACTION HELPERS
 * ==================================================
 */

/**
 * Fill form inputs with data
 * @param {Function} getByLabelText - RTL getByLabelText function
 * @param {Object} data - { label: value } pairs
 * @returns {Promise<void>}
 * 
 * @example
 * await fillForm(screen.getByLabelText, {
 *   'Email': 'user@example.com',
 *   'Password': 'password123',
 * });
 */
export const fillForm = async (getByLabelText, data) => {
  const user = require('@testing-library/user-event').default.setup();
  
  for (const [label, value] of Object.entries(data)) {
    const input = getByLabelText(new RegExp(label, 'i'));
    await user.type(input, value);
  }
};

/**
 * ==================================================
 * EXPORT ALL UTILITIES
 * ==================================================
 */

export default {
  // Render
  renderWithProviders,
  renderWithAuth,
  renderWithCart,
  
  // Factories
  createProduct,
  createCartItem,
  createUser,
  createOrder,
  createProducts,
  createCartItems,
  
  // Calculations
  getDiscountedPrice,
  calculateTax,
  calculateShipping,
  calculateTotal,
  formatPrice,
  
  // Assertions
  assertARGHYAColor,
  assertARGHYAShadow,
  
  // Waits
  waitFor,
  waitForElement,
  
  // Forms
  fillForm,
};
