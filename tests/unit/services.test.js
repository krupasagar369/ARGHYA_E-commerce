import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import axios from 'axios';

// Mock API Client
export const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 5000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/auth/login';
    }
    return Promise.reject(error);
  }
);

describe('API Client - Interceptors', () => {
  let mockLocalStorage;

  beforeEach(() => {
    mockLocalStorage = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    };
    global.localStorage = mockLocalStorage;

    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Request Interceptor', () => {
    it('should add Authorization header when token exists', async () => {
      mockLocalStorage.getItem.mockReturnValue('test-token-123');

      const config = {
        url: '/products',
        method: 'GET',
        headers: {},
      };

      const interceptor = apiClient.interceptors.request.handlers[0];
      const result = await interceptor.fulfilled(config);

      expect(result.headers.Authorization).toBe('Bearer test-token-123');
    });

    it('should not add Authorization header when no token', async () => {
      mockLocalStorage.getItem.mockReturnValue(null);

      const config = {
        url: '/products',
        method: 'GET',
        headers: {},
      };

      const interceptor = apiClient.interceptors.request.handlers[0];
      const result = await interceptor.fulfilled(config);

      expect(result.headers.Authorization).toBeUndefined();
    });

    it('should preserve existing headers', async () => {
      mockLocalStorage.getItem.mockReturnValue('test-token');

      const config = {
        url: '/products',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      };

      const interceptor = apiClient.interceptors.request.handlers[0];
      const result = await interceptor.fulfilled(config);

      expect(result.headers['Content-Type']).toBe('application/json');
      expect(result.headers.Authorization).toBe('Bearer test-token');
    });
  });

  describe('Response Interceptor', () => {
    it('should pass through successful responses', async () => {
      const response = {
        status: 200,
        data: { success: true },
      };

      const interceptor = apiClient.interceptors.response.handlers[0];
      const result = await interceptor.fulfilled(response);

      expect(result).toEqual(response);
    });

    it('should remove token and redirect on 401 error', async () => {
      global.window = {
        location: {
          href: '',
        },
      };

      const error = {
        response: {
          status: 401,
        },
      };

      const interceptor = apiClient.interceptors.response.handlers[0];

      try {
        await interceptor.rejected(error);
      } catch (e) {
        expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('authToken');
        expect(global.window.location.href).toBe('/auth/login');
      }
    });

    it('should pass through other errors without redirect', async () => {
      const error = {
        response: {
          status: 500,
          data: { error: 'Server error' },
        },
      };

      const interceptor = apiClient.interceptors.response.handlers[0];

      try {
        await interceptor.rejected(error);
      } catch (e) {
        expect(mockLocalStorage.removeItem).not.toHaveBeenCalled();
      }
    });
  });
});

// Service functions tests

export const productService = {
  getAll: (params) => apiClient.get('/products', { params }),
  getById: (id) => apiClient.get(`/products/${id}`),
  create: (data) => apiClient.post('/products', data),
  update: (id, data) => apiClient.put(`/products/${id}`, data),
  delete: (id) => apiClient.delete(`/products/${id}`),
};

export const authService = {
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  register: (name, email, password) => apiClient.post('/auth/register', { name, email, password }),
  logout: () => apiClient.post('/auth/logout'),
};

export const cartService = {
  getCart: (userId) => apiClient.get(`/cart?userId=${userId}`),
  addItem: (data) => apiClient.post('/cart', data),
  updateItem: (id, data) => apiClient.put(`/cart/${id}`, data),
  removeItem: (id) => apiClient.delete(`/cart/${id}`),
};

describe('Service Functions - productService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should call correct endpoint for getAll', async () => {
    const spy = vi.spyOn(apiClient, 'get');

    await productService.getAll({ category: 'corporate' });

    expect(spy).toHaveBeenCalledWith('/products', { params: { category: 'corporate' } });
  });

  it('should call correct endpoint for getById', async () => {
    const spy = vi.spyOn(apiClient, 'get');

    await productService.getById(1);

    expect(spy).toHaveBeenCalledWith('/products/1');
  });

  it('should call correct endpoint for create', async () => {
    const spy = vi.spyOn(apiClient, 'post');
    const productData = { name: 'New Product', price: 999 };

    await productService.create(productData);

    expect(spy).toHaveBeenCalledWith('/products', productData);
  });

  it('should call correct endpoint for update', async () => {
    const spy = vi.spyOn(apiClient, 'put');
    const productData = { name: 'Updated Product' };

    await productService.update(1, productData);

    expect(spy).toHaveBeenCalledWith('/products/1', productData);
  });

  it('should call correct endpoint for delete', async () => {
    const spy = vi.spyOn(apiClient, 'delete');

    await productService.delete(1);

    expect(spy).toHaveBeenCalledWith('/products/1');
  });
});

describe('Service Functions - authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should call login endpoint with credentials', async () => {
    const spy = vi.spyOn(apiClient, 'post');

    await authService.login('test@example.com', 'password123');

    expect(spy).toHaveBeenCalledWith('/auth/login', {
      email: 'test@example.com',
      password: 'password123',
    });
  });

  it('should call register endpoint with user data', async () => {
    const spy = vi.spyOn(apiClient, 'post');

    await authService.register('John Doe', 'john@example.com', 'password123');

    expect(spy).toHaveBeenCalledWith('/auth/register', {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    });
  });

  it('should call logout endpoint', async () => {
    const spy = vi.spyOn(apiClient, 'post');

    await authService.logout();

    expect(spy).toHaveBeenCalledWith('/auth/logout');
  });
});

describe('Service Functions - cartService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should get cart for user', async () => {
    const spy = vi.spyOn(apiClient, 'get');

    await cartService.getCart(1);

    expect(spy).toHaveBeenCalledWith('/cart?userId=1');
  });

  it('should add item to cart', async () => {
    const spy = vi.spyOn(apiClient, 'post');
    const item = { productId: 1, quantity: 2 };

    await cartService.addItem(item);

    expect(spy).toHaveBeenCalledWith('/cart', item);
  });

  it('should update cart item', async () => {
    const spy = vi.spyOn(apiClient, 'put');
    const itemData = { quantity: 3 };

    await cartService.updateItem(1, itemData);

    expect(spy).toHaveBeenCalledWith('/cart/1', itemData);
  });

  it('should remove item from cart', async () => {
    const spy = vi.spyOn(apiClient, 'delete');

    await cartService.removeItem(1);

    expect(spy).toHaveBeenCalledWith('/cart/1');
  });
});
