import api from '@/lib/api';

export const categoryService = {
  // Get all active categories
  getAllActiveCategories: async () => {
    const response = await api.get('/categories/active');
    return response.data;
  },

  // Get category by slug
  getCategoryBySlug: async (slug) => {
    const response = await api.get(`/categories/slug/${slug}`);
    return response.data;
  },

  // Get root categories
  getRootCategories: async () => {
    const response = await api.get('/categories/root');
    return response.data;
  },
};
