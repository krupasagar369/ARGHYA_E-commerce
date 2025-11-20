/**
 * API Client Utility
 * Centralized API communication with token management and error handling
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

// ============= TOKEN MANAGEMENT =============

export const tokenManager = {
  getToken: () => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('token')
  },

  setToken: (token) => {
    if (typeof window === 'undefined') return
    localStorage.setItem('token', token)
  },

  clearToken: () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  isTokenValid: () => {
    const token = tokenManager.getToken()
    if (!token) return false
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.exp * 1000 > Date.now()
    } catch (e) {
      return false
    }
  }
}

// ============= API REQUEST HELPER =============

const apiRequest = async (endpoint, options = {}) => {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  const token = tokenManager.getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error(`API Error [${response.status}]:`, errorData)
      throw {
        status: response.status,
        message: errorData.message || `HTTP ${response.status}`,
        data: errorData
      }
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error(`API Request Failed [${endpoint}]:`, error)
    throw error
  }
}

// ============= AUTH ENDPOINTS =============

export const authAPI = {
  login: (email, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username: email, password })
    }),

  register: (email, password, name) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username: email, password, name })
    }),

  logout: () => {
    tokenManager.clearToken()
    return Promise.resolve({ message: 'Logged out' })
  }
}

// ============= CAROUSEL ENDPOINTS =============

export const carouselAPI = {
  getActive: () =>
    apiRequest('/carousel/active', { method: 'GET' })
}

// ============= PRODUCT ENDPOINTS =============

export const productsAPI = {
  getFeatured: () =>
    apiRequest('/products/featured', { method: 'GET' }),

  getLatest: (limit = 10) =>
    apiRequest(`/products/latest?limit=${limit}`, { method: 'GET' }),

  getAll: (page = 1, limit = 20, filters = {}) => {
    const params = new URLSearchParams({ page, limit, ...filters })
    return apiRequest(`/products?${params.toString()}`, { method: 'GET' })
  },

  getById: (id) =>
    apiRequest(`/products/${id}`, { method: 'GET' }),

  search: (query) =>
    apiRequest(`/products/search?q=${encodeURIComponent(query)}`, { method: 'GET' })
}

// ============= CATEGORY ENDPOINTS =============

export const categoriesAPI = {
  getAll: () =>
    apiRequest('/categories', { method: 'GET' })
}

// ============= CART ENDPOINTS =============

export const cartAPI = {
  add: (productId, quantity = 1) =>
    apiRequest('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    }),

  get: () =>
    apiRequest('/cart', { method: 'GET' }),

  updateItem: (itemId, quantity) =>
    apiRequest(`/cart/items/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    }),

  removeItem: (itemId) =>
    apiRequest(`/cart/items/${itemId}`, { method: 'DELETE' }),

  clear: () =>
    apiRequest('/cart/clear', { method: 'DELETE' })
}

// ============= WISHLIST ENDPOINTS =============

export const wishlistAPI = {
  add: (productId) =>
    apiRequest('/wishlist/add', {
      method: 'POST',
      body: JSON.stringify({ productId })
    }),

  get: () =>
    apiRequest('/wishlist', { method: 'GET' }),

  removeItem: (itemId) =>
    apiRequest(`/wishlist/items/${itemId}`, { method: 'DELETE' }),

  check: (productId) =>
    apiRequest(`/wishlist/check/${productId}`, { method: 'GET' })
}

// ============= ORDER ENDPOINTS =============

export const ordersAPI = {
  create: (orderData) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    }),

  getAll: (page = 1, limit = 10) =>
    apiRequest(`/orders?page=${page}&limit=${limit}`, { method: 'GET' }),

  getById: (orderId) =>
    apiRequest(`/orders/${orderId}`, { method: 'GET' })
}

// ============= USER PROFILE ENDPOINTS =============

export const userAPI = {
  getProfile: () =>
    apiRequest('/users/profile', { method: 'GET' }),

  updateProfile: (profileData) =>
    apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    })
}

// ============= ADMIN ENDPOINTS =============

export const adminAPI = {
  // Dashboard
  getDashboard: () =>
    apiRequest('/admin/dashboard', { method: 'GET' }),

  // Products
  createProduct: (productData) =>
    apiRequest('/admin/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    }),

  updateProduct: (id, productData) =>
    apiRequest(`/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    }),

  deleteProduct: (id) =>
    apiRequest(`/admin/products/${id}`, { method: 'DELETE' }),

  // Categories
  createCategory: (categoryData) =>
    apiRequest('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData)
    }),

  updateCategory: (id, categoryData) =>
    apiRequest(`/admin/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData)
    }),

  deleteCategory: (id) =>
    apiRequest(`/admin/categories/${id}`, { method: 'DELETE' }),

  // Orders
  getAllOrders: (page = 1, limit = 20) =>
    apiRequest(`/admin/orders?page=${page}&limit=${limit}`, { method: 'GET' }),

  updateOrderStatus: (orderId, status) =>
    apiRequest(`/admin/orders/${orderId}`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    }),

  // Users
  getAllUsers: (page = 1, limit = 20) =>
    apiRequest(`/admin/users?page=${page}&limit=${limit}`, { method: 'GET' }),

  deleteUser: (userId) =>
    apiRequest(`/admin/users/${userId}`, { method: 'DELETE' }),

  // Carousel
  createCarousel: (carouselData) =>
    apiRequest('/admin/carousel', {
      method: 'POST',
      body: JSON.stringify(carouselData)
    }),

  updateCarousel: (id, carouselData) =>
    apiRequest(`/admin/carousel/${id}`, {
      method: 'PUT',
      body: JSON.stringify(carouselData)
    }),

  deleteCarousel: (id) =>
    apiRequest(`/admin/carousel/${id}`, { method: 'DELETE' })
}

// ============= BATCH API CALLS =============

export const apiBatch = {
  /**
   * Get all home page data in parallel
   */
  getHomepageData: async () => {
    try {
      const [carousel, featured, latest, categories] = await Promise.all([
        carouselAPI.getActive().catch(() => null),
        productsAPI.getFeatured().catch(() => null),
        productsAPI.getLatest(10).catch(() => null),
        categoriesAPI.getAll().catch(() => null)
      ])

      return { carousel, featured, latest, categories }
    } catch (error) {
      console.error('Failed to load homepage data:', error)
      return { carousel: null, featured: null, latest: null, categories: null }
    }
  },

  /**
   * Get complete dashboard data
   */
  getUserDashboard: async () => {
    try {
      const [profile, orders, wishlist, cart] = await Promise.all([
        userAPI.getProfile().catch(() => null),
        ordersAPI.getAll().catch(() => null),
        wishlistAPI.get().catch(() => null),
        cartAPI.get().catch(() => null)
      ])

      return { profile, orders, wishlist, cart }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      return { profile: null, orders: null, wishlist: null, cart: null }
    }
  }
}

export default {
  tokenManager,
  authAPI,
  carouselAPI,
  productsAPI,
  categoriesAPI,
  cartAPI,
  wishlistAPI,
  ordersAPI,
  userAPI,
  adminAPI,
  apiBatch
}
