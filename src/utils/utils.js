import React from 'react';
import { render as rtlRender } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// ============================================
// TESTING UTILITIES (Your existing code)
// ============================================

function render(ui, { ...renderOptions } = {}) {
  function Wrapper({ children }) {
    return <>{children}</>;
  }
  return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}

export * from '@testing-library/react';
export { render, userEvent };

export const waitForText = async (text) => {
  const { waitFor } = await import('@testing-library/react');
  await waitFor(() => {
    expect(screen.getByText(text)).toBeInTheDocument();
  });
};

export const getButton = (name) => screen.getByRole('button', { name });
export const getLink = (name) => screen.getByRole('link', { name });
export const getTextbox = (label) => screen.getByRole('textbox', { name: label });
export const getCombobox = (label) => screen.getByRole('combobox', { name: label });

export const createMockApiResponse = (data, status = 200) => {
  return Promise.resolve({
    data,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    headers: {},
    config: {},
  });
};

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

export const delay = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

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

export const setupUserInteraction = async () => {
  return userEvent.setup({ delay: null });
};

// ============================================
// API UTILITIES (New code)
// ============================================

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
}

export const handleApiError = async (response) => {
  if (response.status === 401) {
    localStorage.removeItem('token')
    window.location.href = '/login'
    throw new Error('Unauthorized. Please login again.')
  }
  
  if (response.status === 403) {
    throw new Error('Access forbidden. Admin privileges required.')
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || `Request failed with status ${response.status}`)
  }
  
  return response
}
