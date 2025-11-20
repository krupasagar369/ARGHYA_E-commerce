/**
 * Jest Integration Tests for API Endpoints
 * Run with: npm test -- api.test.js
 */

import {
  authAPI,
  carouselAPI,
  productsAPI,
  categoriesAPI,
  cartAPI,
  wishlistAPI,
  ordersAPI,
  userAPI,
  adminAPI,
  tokenManager,
  apiBatch
} from '@/lib/api-client'

// Mock fetch for testing
global.fetch = jest.fn()

describe('API Client - Auth Endpoints', () => {
  beforeEach(() => {
    fetch.mockClear()
    localStorage.clear()
  })

  test('authAPI.login should set token on success', async () => {
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlcyI6WyJST0xFX0FETUlOIl0sImV4cCI6OTk5OTk5OTk5OX0.mock'
    const mockResponse = { token: mockToken, user: { id: 1, email: 'test@example.com' } }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    })

    const result = await authAPI.login('test@example.com', 'password123')
    expect(result.token).toBe(mockToken)
    expect(localStorage.getItem('token')).toBe(mockToken)
  })

  test('authAPI.register should create new user', async () => {
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlcyI6WyJST0xFX1VTRVIiXSwiZXhwIjo5OTk5OTk5OTk5fQ.mock'
    const mockResponse = { token: mockToken, user: { id: 2, email: 'new@example.com', name: 'New User' } }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse
    })

    const result = await authAPI.register('new@example.com', 'password123', 'New User')
    expect(result.user.name).toBe('New User')
  })

  test('tokenManager should validate token expiry', () => {
    const validToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjk5OTk5OTk5OTl9.mock'
    tokenManager.setToken(validToken)
    expect(tokenManager.isTokenValid()).toBe(true)

    const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE2MzMyNzI0MDB9.mock'
    tokenManager.setToken(expiredToken)
    expect(tokenManager.isTokenValid()).toBe(false)
  })
})

describe('API Client - Product Endpoints', () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  test('productsAPI.getFeatured should return featured products', async () => {
    const mockProducts = [
      { id: 1, name: 'Product 1', price: 99.99 },
      { id: 2, name: 'Product 2', price: 199.99 }
    ]

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ products: mockProducts })
    })

    const result = await productsAPI.getFeatured()
    expect(result.products).toHaveLength(2)
    expect(result.products[0].name).toBe('Product 1')
  })

  test('productsAPI.getById should fetch single product', async () => {
    const mockProduct = { id: 1, name: 'Product 1', price: 99.99, description: 'Test' }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockProduct
    })

    const result = await productsAPI.getById(1)
    expect(result.id).toBe(1)
    expect(result.name).toBe('Product 1')
  })

  test('productsAPI.getLatest should accept limit param', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ products: [] })
    })

    await productsAPI.getLatest(5)
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('limit=5'),
      expect.any(Object)
    )
  })
})

describe('API Client - Cart Endpoints', () => {
  beforeEach(() => {
    fetch.mockClear()
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjk5OTk5OTk5OTl9.mock'
    tokenManager.setToken(mockToken)
  })

  test('cartAPI.add should add item to cart', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, cartId: 1 })
    })

    const result = await cartAPI.add(1, 2)
    expect(result.success).toBe(true)
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/cart/add'),
      expect.objectContaining({ method: 'POST' })
    )
  })

  test('cartAPI.get should return cart contents', async () => {
    const mockCart = { items: [{ productId: 1, quantity: 2, price: 99.99 }] }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockCart
    })

    const result = await cartAPI.get()
    expect(result.items).toHaveLength(1)
  })
})

describe('API Client - Wishlist Endpoints', () => {
  beforeEach(() => {
    fetch.mockClear()
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjk5OTk5OTk5OTl9.mock'
    tokenManager.setToken(mockToken)
  })

  test('wishlistAPI.add should add product to wishlist', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true })
    })

    const result = await wishlistAPI.add(1)
    expect(result.success).toBe(true)
  })

  test('wishlistAPI.check should check if product is in wishlist', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ inWishlist: true })
    })

    const result = await wishlistAPI.check(1)
    expect(result.inWishlist).toBe(true)
  })
})

describe('API Client - Order Endpoints', () => {
  beforeEach(() => {
    fetch.mockClear()
    const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjk5OTk5OTk5OTl9.mock'
    tokenManager.setToken(mockToken)
  })

  test('ordersAPI.create should create new order', async () => {
    const mockOrder = { orderId: 'ORD123', status: 'pending', total: 299.99 }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockOrder
    })

    const result = await ordersAPI.create({ items: [{ productId: 1, quantity: 1 }] })
    expect(result.orderId).toBe('ORD123')
  })

  test('ordersAPI.getAll should fetch orders with pagination', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ orders: [], total: 0 })
    })

    await ordersAPI.getAll(2, 15)
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('page=2'),
      expect.any(Object)
    )
  })
})

describe('API Client - Error Handling', () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  test('should throw error on failed API call', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ message: 'Unauthorized' })
    })

    await expect(authAPI.login('test@test.com', 'wrong')).rejects.toThrow()
  })

  test('should handle network errors gracefully', async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'))

    await expect(productsAPI.getFeatured()).rejects.toThrow('Network error')
  })
})

describe('API Client - Batch Calls', () => {
  beforeEach(() => {
    fetch.mockClear()
  })

  test('apiBatch.getHomepageData should fetch all homepage data', async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ data: [] })
    })

    const result = await apiBatch.getHomepageData()
    expect(fetch).toHaveBeenCalledTimes(4) // carousel, featured, latest, categories
    expect(result).toHaveProperty('carousel')
    expect(result).toHaveProperty('featured')
    expect(result).toHaveProperty('latest')
    expect(result).toHaveProperty('categories')
  })
})
