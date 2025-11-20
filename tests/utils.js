import React from 'react';
import { render as rtlRender } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

/**
 * Custom render function that wraps components with necessary providers
 * Add AuthContext, CartContext, etc. as needed
 */
function render(ui, { ...renderOptions } = {}) {
  function Wrapper({ children }) {
    return <>{children}</>;
  }

  return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}

/**
 * Test utilities export
 */
export * from '@testing-library/react';
export { render, userEvent };

/**
 * Common test utilities
 */

/**
 * Wait for element with specific text
 */
export const waitForText = async (text) => {
  const { waitFor } = await import('@testing-library/react');
  await waitFor(() => {
    expect(screen.getByText(text)).toBeInTheDocument();
  });
};

/**
 * Get elements by role with friendly names
 */
export const getButton = (name) => screen.getByRole('button', { name });
export const getLink = (name) => screen.getByRole('link', { name });
export const getTextbox = (label) => screen.getByRole('textbox', { name: label });
export const getCombobox = (label) => screen.getByRole('combobox', { name: label });

/**
 * Mock API response helper
 */
export const createMockApiResponse = (data, status = 200) => {
  return Promise.resolve({
    data,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    headers: {},
    config: {},
  });
};

/**
 * Mock API error helper
 */
export const createMockApiError = (message, status = 400) => {
  return Promise.reject({
    response: {
      data: { error: message },
      status,
      statusText: 'Error',
    },
    message,
  });
};

/**
 * Create mock localStorage
 */
export const createMockStorage = () => {
  let store = {};

  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
};

/**
 * Delay helper for async operations
 */
export const delay = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mock image loading
 */
export const mockImageLoad = () => {
  const loadedImages = [];

  global.Image = class Image {
    constructor() {
      this.src = '';
    }

    set src(url) {
      this._src = url;
      if (url) {
        loadedImages.push(url);
        setTimeout(() => this.onload?.(), 0);
      }
    }

    get src() {
      return this._src;
    }
  };

  return loadedImages;
};

/**
 * Setup user interaction with form
 */
export const setupUserInteraction = async () => {
  return userEvent.setup({ delay: null });
};
