# API Testing Quick Reference Card

## 🚀 Quick Start

### 1. Open API Test Page
```
http://localhost:3000/api-test
```

### 2. Login with Test Credentials
```
Email: admin@arghyacg.com
Password: Adminarghya@123
```

### 3. Click "▶ Test" to test any endpoint
### 4. Click "▼" to expand and see response

---

## 📦 API Client Usage

### Import
```javascript
import {
  authAPI,
  productsAPI,
  cartAPI,
  wishlistAPI,
  ordersAPI,
  userAPI,
  adminAPI,
  tokenManager
} from '@/lib/api-client'
```

### Token Management
```javascript
// Get current token
const token = tokenManager.getToken()

// Set token (usually done after login)
tokenManager.setToken(response.token)

// Check if token is valid
if (tokenManager.isTokenValid()) { ... }

// Clear token (logout)
tokenManager.clearToken()
```

---

## 🔐 Authentication

```javascript
// Login
const { token, user } = await authAPI.login('email@test.com', 'password')
tokenManager.setToken(token)

// Register
const { token, user } = await authAPI.register('email@test.com', 'pass', 'Name')

// Logout
await authAPI.logout()
```

---

## 🛍️ Products

```javascript
// Featured products
const { products } = await productsAPI.getFeatured()

// Latest products
const { products } = await productsAPI.getLatest(10)

// All products (paginated)
const { products, total } = await productsAPI.getAll(page=1, limit=20)

// Single product
const product = await productsAPI.getById(productId)

// Search
const { products } = await productsAPI.search('laptop')
```

---

## 🛒 Shopping Cart

```javascript
// Add to cart
await cartAPI.add(productId=1, quantity=2)

// View cart
const { items, total } = await cartAPI.get()

// Update quantity
await cartAPI.updateItem(itemId=1, quantity=5)

// Remove item
await cartAPI.removeItem(itemId=1)

// Clear cart
await cartAPI.clear()
```

---

## ❤️ Wishlist

```javascript
// Add to wishlist
await wishlistAPI.add(productId=1)

// View wishlist
const { items } = await wishlistAPI.get()

// Check if product in wishlist
const { inWishlist } = await wishlistAPI.check(productId=1)

// Remove from wishlist
await wishlistAPI.removeItem(itemId=1)
```

---

## 📦 Orders

```javascript
// Create order
const order = await ordersAPI.create({
  items: [{ productId: 1, quantity: 2 }],
  shippingAddress: '123 Main St',
  paymentMethod: 'card'
})

// Get my orders
const { orders } = await ordersAPI.getAll(page=1, limit=10)

// Get order details
const order = await ordersAPI.getById(orderId)
```

---

## 👤 User Profile

```javascript
// Get profile
const profile = await userAPI.getProfile()

// Update profile
await userAPI.updateProfile({
  firstName: 'John',
  lastName: 'Doe',
  phone: '+1234567890'
})
```

---

## 🔧 Admin Endpoints

```javascript
// Dashboard stats
const stats = await adminAPI.getDashboard()

// Manage users
const { users } = await adminAPI.getAllUsers(page=1, limit=20)
await adminAPI.deleteUser(userId)

// Manage orders
const { orders } = await adminAPI.getAllOrders(page=1, limit=20)
await adminAPI.updateOrderStatus(orderId, 'shipped')

// Manage products
await adminAPI.createProduct({ name, price, description, stock })
await adminAPI.updateProduct(productId, { name, price })
await adminAPI.deleteProduct(productId)

// Manage categories
await adminAPI.createCategory({ name, description })
await adminAPI.updateCategory(categoryId, { name })
await adminAPI.deleteCategory(categoryId)

// Manage carousel
await adminAPI.createCarousel({ title, image, link })
await adminAPI.updateCarousel(carouselId, { title, image })
await adminAPI.deleteCarousel(carouselId)
```

---

## 🔄 Batch Calls (Load Multiple APIs)

```javascript
import { apiBatch } from '@/lib/api-client'

// Load all homepage data at once
const { carousel, featured, latest, categories } = await apiBatch.getHomepageData()

// Load all user dashboard data
const { profile, orders, wishlist, cart } = await apiBatch.getUserDashboard()
```

---

## ⚡ Advanced Utilities

### Retry Logic
```javascript
import { withRetry } from '@/lib/api-utils'

const result = await withRetry(
  () => productsAPI.getFeatured(),
  maxAttempts=3,
  delayMs=1000
)
```

### Caching
```javascript
import { APICache } from '@/lib/api-utils'

const cache = new APICache(ttlMs=60000)

if (cache.has('products')) {
  return cache.get('products')
}

const products = await productsAPI.getFeatured()
cache.set('products', products)
```

### Rate Limiting
```javascript
import { RateLimiter } from '@/lib/api-utils'

const limiter = new RateLimiter(requestsPerSecond=10)

await limiter.acquire()
const result = await someAPICall()
```

### Request Timeout
```javascript
import { withTimeout } from '@/lib/api-utils'

const result = await withTimeout(
  productsAPI.getFeatured(),
  timeoutMs=5000
)
```

### Error Handling
```javascript
import { APIError } from '@/lib/api-utils'

try {
  const result = await authAPI.login(email, password)
} catch (error) {
  if (error instanceof APIError) {
    console.error(`[${error.status}] ${error.message}`)
    console.error(error.data)
  }
}
```

---

## 🧪 Running Tests

### Manual Testing
```
Open http://localhost:3000/api-test in browser
```

### Unit Tests (Jest)
```bash
npm test
npm test -- api.test.js
npm test -- api.test.js --watch
```

### E2E Tests (Playwright)
```bash
npx playwright test
npx playwright test api.spec.js
npx playwright test --ui
npx playwright test --debug
```

---

## 🔍 Debugging

### Enable Debug Mode
```javascript
import { enableAPIDebugMode } from '@/lib/api-utils'

enableAPIDebugMode(true)
```

### Check API Health
```javascript
import { checkAPIHealth } from '@/lib/api-utils'

const health = await checkAPIHealth([
  '/api/products/featured',
  '/api/categories',
  '/api/carousel/active'
])
console.log(health)
```

### Check Network Status
```javascript
import { isOnline, onNetworkStateChange } from '@/lib/api-utils'

if (!isOnline()) {
  console.log('No internet connection')
}

onNetworkStateChange((online) => {
  console.log(online ? 'Back online' : 'Offline')
})
```

---

## 📊 Response Status Codes

| Code | Meaning | Action |
|------|---------|--------|
| 200 | Success | Data returned |
| 201 | Created | New resource created |
| 204 | No Content | Success, no data to return |
| 400 | Bad Request | Invalid data sent |
| 401 | Unauthorized | Need to login |
| 403 | Forbidden | Don't have permission |
| 404 | Not Found | Resource doesn't exist |
| 408 | Timeout | Request took too long |
| 429 | Rate Limited | Too many requests |
| 500 | Server Error | Backend issue |

---

## 🔗 Useful Links

- **Test Page**: `http://localhost:3000/api-test`
- **Login Page**: `http://localhost:3000/login`
- **Full Guide**: [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)
- **API Client**: `src/lib/api-client.js`
- **API Utils**: `src/lib/api-utils.js`
- **Jest Tests**: `tests/api.test.js`
- **Playwright Tests**: `tests/api.spec.js`

---

## 💡 Pro Tips

1. **Always login first** for protected endpoints
2. **Check browser console** (F12) for detailed error messages
3. **Use Network tab** to see actual API requests
4. **Check token validity** with `tokenManager.isTokenValid()`
5. **Clear cache** with `cache.clear()` when testing
6. **Use retry logic** for flaky endpoints
7. **Test offline** with DevTools offline mode
8. **Monitor performance** with browser DevTools

---

**Last Updated**: November 2024 | **Version**: 1.0
