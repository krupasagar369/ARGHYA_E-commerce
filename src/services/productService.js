import api from '@/lib/api';

export const productService = {
  // Get all products
  getAllProducts: async (page = 0, size = 12) => {
    const response = await api.get(`/products?page=${page}&size=${size}`);
    return response.data;
  },

  // Get product by ID
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Get featured products
  getFeaturedProducts: async () => {
    const response = await api.get('/products/featured');
    return response.data;
  },

  // Get latest products
  getLatestProducts: async (limit = 8) => {
    const response = await api.get(`/products/latest?limit=${limit}`);
    return response.data;
  },

  // Search products
  searchProducts: async (keyword) => {
    const response = await api.get(`/products/search?keyword=${keyword}`);
    return response.data;
  },

  // Get products by category
  getProductsByCategory: async (categoryId) => {
    const response = await api.get(`/products/category/${categoryId}`);
    return response.data;
  },
};
