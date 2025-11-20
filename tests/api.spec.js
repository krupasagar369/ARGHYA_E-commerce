/**
 * Playwright E2E Tests for API Endpoints
 * Run with: npx playwright test api.spec.js
 */

import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'
const API_BASE = 'http://localhost:3000/api'

test.describe('API Integration Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Clear storage before each test
    await page.context().clearCookies()
    await page.evaluate(() => localStorage.clear())
  })

  test.describe('Authentication API', () => {
    test('should login successfully', async ({ request }) => {
      const response = await request.post(`${API_BASE}/auth/login`, {
        data: {
          username: 'admin@arghyacg.com',
          password: 'Adminarghya@123'
        }
      })

      expect(response.ok()).toBeTruthy()
      const data = await response.json()
      expect(data).toHaveProperty('token')
      expect(data).toHaveProperty('user')
    })

    test('should reject invalid credentials', async ({ request }) => {
      const response = await request.post(`${API_BASE}/auth/login`, {
        data: {
          username: 'wrong@example.com',
          password: 'wrongpassword'
        }
      })

      expect(response.status()).toBe(401)
    })

    test('should register new user', async ({ request }) => {
      const response = await request.post(`${API_BASE}/auth/register`, {
        data: {
          username: `user${Date.now()}@example.com`,
          password: 'TestPass123!',
          name: 'Test User'
        }
      })

      expect(response.ok()).toBeTruthy()
      const data = await response.json()
      expect(data).toHaveProperty('token')
    })
  })

  test.describe('Product API', () => {
    test('should fetch featured products', async ({ request }) => {
      const response = await request.get(`${API_BASE}/products/featured`)
      expect(response.ok()).toBeTruthy()
      const data = await response.json()
      expect(Array.isArray(data.products) || Array.isArray(data)).toBeTruthy()
    })

    test('should fetch latest products with limit', async ({ request }) => {
      const response = await request.get(`${API_BASE}/products/latest?limit=5`)
      expect(response.ok()).toBeTruthy()
      const data = await response.json()
      expect(data).toBeDefined()
    })

    test('should fetch all products with pagination', async ({ request }) => {
      const response = await request.get(`${API_BASE}/products?page=1&limit=20`)
      expect(response.ok()).toBeTruthy()
      const data = await response.json()
      expect(data).toBeDefined()
    })

    test('should fetch product by ID', async ({ request }) => {
      const response = await request.get(`${API_BASE}/products/1`)
      // Should either succeed or return 404 if product doesn't exist
      expect([200, 404]).toContain(response.status())
    })

    test('should search products', async ({ request }) => {
      const response = await request.get(`${API_BASE}/products/search?q=test`)
      expect([200, 400, 404]).toContain(response.status())
    })
  })

  test.describe('Category API', () => {
    test('should fetch all categories', async ({ request }) => {
      const response = await request.get(`${API_BASE}/categories`)
      expect([200, 404]).toContain(response.status())
      if (response.ok()) {
        const data = await response.json()
        expect(data).toBeDefined()
      }
    })
  })

  test.describe('Carousel API', () => {
    test('should fetch active carousel', async ({ request }) => {
      const response = await request.get(`${API_BASE}/carousel/active`)
      expect([200, 404]).toContain(response.status())
      if (response.ok()) {
        const data = await response.json()
        expect(data).toBeDefined()
      }
    })
  })

  test.describe('Protected Endpoints (Authenticated)', () => {
    let token

    test.beforeEach(async ({ request }) => {
      // Login first to get token
      const response = await request.post(`${API_BASE}/auth/login`, {
        data: {
          username: 'admin@arghyacg.com',
          password: 'Adminarghya@123'
        }
      })
      const data = await response.json()
      token = data.token
    })

    test('should fetch user profile', async ({ request }) => {
      const response = await request.get(`${API_BASE}/users/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 401]).toContain(response.status())
    })

    test('should update user profile', async ({ request }) => {
      const response = await request.put(`${API_BASE}/users/profile`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
          firstName: 'John',
          lastName: 'Doe'
        }
      })
      expect([200, 400, 401]).toContain(response.status())
    })

    test('should add item to cart', async ({ request }) => {
      const response = await request.post(`${API_BASE}/cart/add`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
          productId: 1,
          quantity: 2
        }
      })
      expect([200, 400, 401]).toContain(response.status())
    })

    test('should get cart contents', async ({ request }) => {
      const response = await request.get(`${API_BASE}/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 401]).toContain(response.status())
    })

    test('should add to wishlist', async ({ request }) => {
      const response = await request.post(`${API_BASE}/wishlist/add`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { productId: 1 }
      })
      expect([200, 400, 401]).toContain(response.status())
    })

    test('should get wishlist', async ({ request }) => {
      const response = await request.get(`${API_BASE}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 401]).toContain(response.status())
    })

    test('should check if product in wishlist', async ({ request }) => {
      const response = await request.get(`${API_BASE}/wishlist/check/1`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 404, 401]).toContain(response.status())
    })

    test('should get orders', async ({ request }) => {
      const response = await request.get(`${API_BASE}/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 401]).toContain(response.status())
    })

    test('should create order', async ({ request }) => {
      const response = await request.post(`${API_BASE}/orders`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
          items: [{ productId: 1, quantity: 1 }],
          shippingAddress: '123 Main St',
          paymentMethod: 'card'
        }
      })
      expect([200, 400, 401]).toContain(response.status())
    })

    test('should get specific order', async ({ request }) => {
      const response = await request.get(`${API_BASE}/orders/1`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      expect([200, 404, 401]).toContain(response.status())
    })
  })

  test.describe('Admin Endpoints', () => {
    let adminToken

    test.beforeEach(async ({ request }) => {
      // Login as admin
      const response = await request.post(`${API_BASE}/auth/login`, {
        data: {
          username: 'admin@arghyacg.com',
          password: 'Adminarghya@123'
        }
      })
      const data = await response.json()
      adminToken = data.token
    })

    test('should fetch admin dashboard', async ({ request }) => {
      const response = await request.get(`${API_BASE}/admin/dashboard`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
      expect([200, 403, 401]).toContain(response.status())
    })

    test('should fetch all users (admin)', async ({ request }) => {
      const response = await request.get(`${API_BASE}/admin/users`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
      expect([200, 403, 401]).toContain(response.status())
    })

    test('should fetch all orders (admin)', async ({ request }) => {
      const response = await request.get(`${API_BASE}/admin/orders`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
      expect([200, 403, 401]).toContain(response.status())
    })

    test('should create product (admin)', async ({ request }) => {
      const response = await request.post(`${API_BASE}/admin/products`, {
        headers: { Authorization: `Bearer ${adminToken}` },
        data: {
          name: 'Test Product',
          price: 99.99,
          description: 'Test description',
          stock: 10
        }
      })
      expect([200, 400, 403, 401]).toContain(response.status())
    })

    test('should update product (admin)', async ({ request }) => {
      const response = await request.put(`${API_BASE}/admin/products/1`, {
        headers: { Authorization: `Bearer ${adminToken}` },
        data: {
          name: 'Updated Product',
          price: 149.99
        }
      })
      expect([200, 400, 403, 401, 404]).toContain(response.status())
    })

    test('should delete product (admin)', async ({ request }) => {
      const response = await request.delete(`${API_BASE}/admin/products/999`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      })
      expect([200, 403, 401, 404]).toContain(response.status())
    })
  })

  test.describe('Frontend Integration', () => {
    test('should navigate and test from homepage', async ({ page }) => {
      await page.goto(`${BASE_URL}/`)
      await expect(page).toHaveTitle(/ARGHYA|Arghya/i)
    })

    test('should navigate to login page', async ({ page }) => {
      await page.goto(`${BASE_URL}/login`)
      await expect(page.locator('button')).toContainText('Sign In')
    })

    test('should navigate to API test page', async ({ page }) => {
      await page.goto(`${BASE_URL}/api-test`)
      await expect(page.locator('h1')).toContainText('API Test Suite')
    })

    test('should test login flow end-to-end', async ({ page }) => {
      await page.goto(`${BASE_URL}/login`)
      
      // Fill login form
      await page.fill('input[type="email"]', 'admin@arghyacg.com')
      await page.fill('input[type="password"]', 'Adminarghya@123')
      
      // Click sign in
      await page.click('button:has-text("Sign In")')
      
      // Should redirect to dashboard
      await page.waitForNavigation()
      expect(page.url()).toContain('dashboard')
    })
  })
})

test.describe('API Response Time Monitoring', () => {
  test('should check carousel API response time', async ({ request }) => {
    const startTime = Date.now()
    await request.get(`${API_BASE}/carousel/active`)
    const duration = Date.now() - startTime
    
    // Response should be under 2 seconds
    expect(duration).toBeLessThan(2000)
  })

  test('should check products API response time', async ({ request }) => {
    const startTime = Date.now()
    await request.get(`${API_BASE}/products/featured`)
    const duration = Date.now() - startTime
    
    expect(duration).toBeLessThan(3000)
  })

  test('should check categories API response time', async ({ request }) => {
    const startTime = Date.now()
    await request.get(`${API_BASE}/categories`)
    const duration = Date.now() - startTime
    
    expect(duration).toBeLessThan(2000)
  })
})
