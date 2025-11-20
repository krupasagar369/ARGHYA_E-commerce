# ARGHYA API Testing Guide

## Overview

This guide covers how to test all API endpoints for the ARGHYA E-Commerce project. Three testing approaches are provided:

1. **Manual Testing** - Interactive test page in the browser
2. **Unit Tests** - Jest tests for individual API functions
3. **E2E Tests** - Playwright integration tests

---

## 1. Manual API Testing

### Access the Test Page

Open your browser and navigate to:
```
http://localhost:3000/api-test
```

### Features

- **Authentication Section**: Login with test credentials to get a token
  - Email: `admin@arghyacg.com`
  - Password: `Adminarghya@123`
  - Or register a new account

- **Tabbed Interface**: Organized by endpoint category
  - **Auth**: Login, Register
  - **Home Page**: Carousel, Featured Products, Latest Products, Categories
  - **Products**: Get All, Get by ID, Search
  - **Cart**: Get, Add, Update, Remove, Clear
  - **Wishlist**: Get, Add, Check, Remove
  - **Orders**: Create, Get All, Get by ID
  - **User Profile**: Get, Update
  - **Admin**: Dashboard, Users, Orders, Products, Categories, Carousel
  - **Batch Calls**: Load multiple endpoints at once

### How to Test an Endpoint

1. Click the **▶ Test** button next to an endpoint
2. Wait for the request to complete
3. Click **▼** to expand and see the response
4. Check for **✅ Success** (green) or **❌ Error** (red) messages

### Test Data

**Login Credentials (Admin)**
```
Email: admin@arghyacg.com
Password: Adminarghya@123
```

**Test with Different Roles**
- Any other email/password combo logs in as regular user
- Regular users can't access `/admin/*` endpoints

---

## 2. API Client Library (`src/lib/api-client.js`)

### Token Management

```javascript
import { tokenManager } from '@/lib/api-client'

// Get token
const token = tokenManager.getToken()

// Set token
tokenManager.setToken('your-jwt-token')

// Check if valid
if (tokenManager.isTokenValid()) {
  // Token is valid and not expired
}

// Clear token
tokenManager.clearToken()
```

### Using API Functions

#### Authentication
```javascript
import { authAPI } from '@/lib/api-client'

// Login
const { token, user } = await authAPI.login('email@example.com', 'password')

// Register
const { token, user } = await authAPI.register('email@example.com', 'password', 'Full Name')

// Logout
await authAPI.logout()
```

#### Products
```javascript
import { productsAPI } from '@/lib/api-client'

// Get featured products
const featured = await productsAPI.getFeatured()

// Get latest products
const latest = await productsAPI.getLatest(10)

// Get all products with pagination
const all = await productsAPI.getAll(page=1, limit=20)

// Get specific product
const product = await productsAPI.getById(1)

// Search products
const results = await productsAPI.search('laptop')
```

#### Cart
```javascript
import { cartAPI } from '@/lib/api-client'

// Add item to cart
await cartAPI.add(productId=1, quantity=2)

// Get cart
const cart = await cartAPI.get()

// Update cart item
await cartAPI.updateItem(itemId=1, quantity=5)

// Remove item
await cartAPI.removeItem(itemId=1)

// Clear entire cart
await cartAPI.clear()
```

#### Wishlist
```javascript
import { wishlistAPI } from '@/lib/api-client'

// Add to wishlist
await wishlistAPI.add(productId=1)

// Get wishlist
const wishlist = await wishlistAPI.get()

// Check if in wishlist
const { inWishlist } = await wishlistAPI.check(productId=1)

// Remove from wishlist
await wishlistAPI.removeItem(itemId=1)
```

#### Orders
```javascript
import { ordersAPI } from '@/lib/api-client'

// Create order
const order = await ordersAPI.create({
  items: [{ productId: 1, quantity: 2 }],
  shippingAddress: '123 Main St',
  paymentMethod: 'card'
})

// Get all orders
const orders = await ordersAPI.getAll(page=1, limit=10)

// Get specific order
const order = await ordersAPI.getById(orderId='ORD123')
```

#### User Profile
```javascript
import { userAPI } from '@/lib/api-client'

// Get profile
const profile = await userAPI.getProfile()

// Update profile
await userAPI.updateProfile({
  firstName: 'John',
  lastName: 'Doe',
  phone: '555-1234'
})
```

#### Admin Endpoints
```javascript
import { adminAPI } from '@/lib/api-client'

// Dashboard
const dashboard = await adminAPI.getDashboard()

// Get all users
const users = await adminAPI.getAllUsers(page=1, limit=20)

// Get all orders
const orders = await adminAPI.getAllOrders(page=1, limit=20)

// Create product
await adminAPI.createProduct({
  name: 'New Product',
  price: 99.99,
  description: 'Product description',
  stock: 100
})

// Update product
await adminAPI.updateProduct(1, {
  name: 'Updated Name',
  price: 149.99
})

// Delete product
await adminAPI.deleteProduct(1)
```

#### Batch Calls
```javascript
import { apiBatch } from '@/lib/api-client'

// Get all homepage data at once
const { carousel, featured, latest, categories } = await apiBatch.getHomepageData()

// Get all user dashboard data
const { profile, orders, wishlist, cart } = await apiBatch.getUserDashboard()
```

### Error Handling

All API functions throw errors on failure:

```javascript
try {
  const result = await authAPI.login('email@example.com', 'password')
  tokenManager.setToken(result.token)
} catch (error) {
  console.error('Login failed:', error.message)
  console.error('Status:', error.status)
  console.error('Details:', error.data)
}
```

---

## 3. Unit Testing with Jest

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
npm test -- api.test.js
```

### Test Structure

Tests are located in `tests/api.test.js` and cover:

- **Auth Tests**: Login, registration, token validation
- **Product Tests**: Featured, latest, by ID, search
- **Cart Tests**: Add, get, update, remove
- **Wishlist Tests**: Add, get, check, remove
- **Order Tests**: Create, get all, get by ID
- **Error Handling**: Invalid credentials, network errors
- **Batch Calls**: Parallel API requests

### Example Test Output

```
PASS  tests/api.test.js
  API Client - Auth Endpoints
    ✓ authAPI.login should set token on success (45ms)
    ✓ authAPI.register should create new user (32ms)
    ✓ tokenManager should validate token expiry (12ms)
  API Client - Product Endpoints
    ✓ productsAPI.getFeatured should return featured products (38ms)
    ✓ productsAPI.getById should fetch single product (35ms)
    ✓ productsAPI.getLatest should accept limit param (28ms)
  ...
  
Test Suites: 1 passed, 1 total
Tests:       25 passed, 25 total
```

---

## 4. E2E Testing with Playwright

### Run All E2E Tests
```bash
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test api.spec.js
```

### Run in UI Mode (Recommended)
```bash
npx playwright test --ui
```

### Run in Debug Mode
```bash
npx playwright test --debug
```

### Test Structure

Tests are located in `tests/api.spec.js` and cover:

- **Authentication**: Login, registration, invalid credentials
- **Product API**: Featured, latest, all, by ID, search
- **Category API**: Get all categories
- **Carousel API**: Get active carousel
- **Protected Endpoints**: Requires authentication
  - User profile (get, update)
  - Cart (add, get)
  - Wishlist (add, get, check)
  - Orders (create, get all, get by ID)
- **Admin Endpoints**: Requires admin role
  - Dashboard
  - Users management
  - Orders management
  - Products management
- **Frontend Integration**: E2E page flows
- **Performance**: API response times

### Example Test Output

```
Running 45 tests using 3 workers
...
✓ 45 passed (8.5s)

PASSED tests/api.spec.js
  API Integration Tests
    Authentication API (3 tests)
    Product API (5 tests)
    Category API (1 test)
    Carousel API (1 test)
    Protected Endpoints (10 tests)
    Admin Endpoints (6 tests)
    Frontend Integration (3 tests)
    API Response Time Monitoring (3 tests)
```

---

## 5. API Endpoint Checklist

### ✅ Public Endpoints (No Auth Required)

- [ ] `GET /api/carousel/active` - Get active carousel slides
- [ ] `GET /api/products/featured` - Get featured products
- [ ] `GET /api/products/latest?limit=10` - Get latest products
- [ ] `GET /api/products` - Get all products (paginated)
- [ ] `GET /api/products/{id}` - Get single product
- [ ] `GET /api/categories` - Get all categories
- [ ] `POST /api/auth/login` - User login
- [ ] `POST /api/auth/register` - User registration

### ✅ Protected Endpoints (Auth Required)

- [ ] `GET /api/cart` - Get user's cart
- [ ] `POST /api/cart/add` - Add item to cart
- [ ] `PUT /api/cart/items/{itemId}` - Update cart item
- [ ] `DELETE /api/cart/items/{itemId}` - Remove cart item
- [ ] `DELETE /api/cart/clear` - Clear entire cart
- [ ] `GET /api/wishlist` - Get user's wishlist
- [ ] `POST /api/wishlist/add` - Add to wishlist
- [ ] `GET /api/wishlist/check/{productId}` - Check if in wishlist
- [ ] `DELETE /api/wishlist/items/{itemId}` - Remove from wishlist
- [ ] `GET /api/orders` - Get user's orders
- [ ] `POST /api/orders` - Create new order
- [ ] `GET /api/orders/{orderId}` - Get specific order
- [ ] `GET /api/users/profile` - Get user profile
- [ ] `PUT /api/users/profile` - Update user profile

### ✅ Admin Endpoints (Admin Auth Required)

- [ ] `GET /api/admin/dashboard` - Admin dashboard stats
- [ ] `GET /api/admin/users` - Get all users
- [ ] `DELETE /api/admin/users/{userId}` - Delete user
- [ ] `GET /api/admin/orders` - Get all orders
- [ ] `PUT /api/admin/orders/{orderId}` - Update order status
- [ ] `GET /api/admin/products` - Get all products (admin)
- [ ] `POST /api/admin/products` - Create product
- [ ] `PUT /api/admin/products/{id}` - Update product
- [ ] `DELETE /api/admin/products/{id}` - Delete product
- [ ] `GET /api/admin/categories` - Get all categories (admin)
- [ ] `POST /api/admin/categories` - Create category
- [ ] `PUT /api/admin/categories/{id}` - Update category
- [ ] `DELETE /api/admin/categories/{id}` - Delete category
- [ ] `GET /api/admin/carousel` - Get carousel (admin)
- [ ] `POST /api/admin/carousel` - Create carousel slide
- [ ] `PUT /api/admin/carousel/{id}` - Update carousel slide
- [ ] `DELETE /api/admin/carousel/{id}` - Delete carousel slide

---

## 6. Mock API Routes

For local development, mock API routes are provided:

**Files:**
- `src/app/api/auth/login/route.js` - Mock login endpoint
- `src/app/api/auth/register/route.js` - Mock registration endpoint

**Test Credentials:**
- Email: `admin@arghyacg.com`
- Password: `Adminarghya@123`
- Role: `ADMIN` (redirects to `/admin/dashboard`)

Any other valid credentials redirect to `/dashboard` as a regular user.

---

## 7. Debugging Tips

### Check Browser Console

1. Open DevTools (`F12`)
2. Go to **Console** tab
3. Look for API error messages
4. Check **Network** tab for request details

### Check Server Logs

In the terminal where you ran `npm run dev`:

```
GET /api/products/featured 200 in 125ms
POST /api/auth/login 200 in 89ms
```

Status codes:
- `200` - Success
- `400` - Bad request (invalid data)
- `401` - Unauthorized (no token or invalid token)
- `403` - Forbidden (not enough permissions)
- `404` - Not found
- `500` - Server error

### Test with cURL

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin@arghyacg.com","password":"Adminarghya@123"}'

# Get featured products
curl http://localhost:3000/api/products/featured

# Add to cart (with token)
curl -X POST http://localhost:3000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"productId":1,"quantity":2}'
```

---

## 8. Common Issues

### Issue: "Token not found" error

**Solution**: Make sure to login first and get a valid token.

### Issue: "401 Unauthorized" on protected endpoints

**Solution**: 
1. Login to get a token
2. Make sure the token is stored in localStorage
3. Check that the Authorization header is being sent

### Issue: "CORS error"

**Solution**: This shouldn't happen with the mock API, but if connecting to a real backend, ensure CORS is configured on the backend.

### Issue: API returns 404

**Solution**: 
- Check if the endpoint path is correct
- Verify the backend is running
- Check if the resource exists

---

## 9. Next Steps

1. **Start dev server**: `npm run dev`
2. **Open test page**: `http://localhost:3000/api-test`
3. **Login** with test credentials
4. **Test endpoints** by clicking buttons
5. **Run Jest tests**: `npm test`
6. **Run E2E tests**: `npx playwright test --ui`

---

## 10. API Documentation Reference

For detailed API specifications, refer to:
- Backend API documentation (provided by backend team)
- Postman collection (if available)
- Database schema documentation

---

**Last Updated**: November 2024
**Test Coverage**: 45+ test cases
**Supported Endpoints**: 40+ API routes
