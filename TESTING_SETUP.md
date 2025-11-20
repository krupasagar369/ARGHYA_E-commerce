# ARGHYA Testing Suite - Complete Setup

## 🎯 Quick Start

```bash
# Install all dependencies (already done)
npm install

# Run tests in watch mode
npm run test:watch

# Run E2E tests (dev server must be running)
npm run e2e

# View coverage report
npm run test:coverage
```

---

## 📦 What's Been Set Up

### ✅ Testing Frameworks Installed

- **Vitest** - Ultra-fast unit & integration test runner
- **React Testing Library** - Component testing with user-centric approach
- **Playwright** - E2E testing across multiple browsers
- **Mock Service Worker (MSW)** - API request mocking

### ✅ Configuration Files Created

1. **`vitest.config.js`** - Vitest configuration
   - jsdom environment for DOM testing
   - Path aliases (@/, @components, etc.)
   - Coverage configuration (70% threshold)
   - MSW integration

2. **`playwright.config.ts`** - Playwright configuration
   - Multi-browser testing (Chromium, Firefox, WebKit)
   - Mobile device testing (Pixel 5, iPhone 12)
   - Screenshots on failure
   - Video recording on failure

3. **`jest.config.js`** - Alternative Jest setup (optional)
4. **`tests/setup.js`** - Global test environment
   - MSW server setup
   - Mock localStorage/sessionStorage
   - Browser API mocks

### ✅ Test Directories Created

```
tests/
├── unit/                          # Unit tests
│   ├── utils.test.js             # ✅ Utility functions (formatPrice, formatDate, etc.)
│   ├── services.test.js          # ✅ API services (productService, authService, cartService)
│   └── hooks.test.js             # ✅ Custom hooks (useCart, useWishlist, useAuth)
├── integration/                   # Integration tests
│   ├── components.test.js        # ✅ Component integration (ProductCard, ProductListing with filters)
│   └── forms.test.js             # ✅ Form flows (LoginForm, ShoppingCart)
├── e2e/                          # End-to-end tests
│   └── user-flows.spec.ts        # ✅ Complete user journeys
├── mocks/                        # Mock setup
│   ├── handlers.js               # ✅ MSW request handlers (all endpoints)
│   └── mockData.js               # ✅ Mock data (products, users, orders, etc.)
├── fixtures/                     # Test fixtures
├── setup.js                      # Global setup
└── utils.js                      # Test utilities
```

### ✅ Test Scripts Added to package.json

```json
{
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage",
  "test:watch": "vitest --watch",
  "test:run": "vitest run",
  "e2e": "playwright test",
  "e2e:debug": "playwright test --debug",
  "e2e:ui": "playwright test --ui",
  "e2e:report": "playwright show-report"
}
```

---

## 🧪 Example Tests Created (5+ Files)

### 1. **Unit Tests: `tests/unit/utils.test.js`**

Tests for utility functions:
- `formatPrice()` - INR currency formatting
- `formatDate()` - Date formatting
- `truncateText()` - Text truncation
- `calculateDiscount()` - Discount calculation
- `capitalize()` - String capitalization

✅ **26 test cases** covering:
- Valid inputs
- Edge cases (empty, null, zero)
- Large numbers
- Special characters
- Decimal handling

**Run**: `npm run test -- tests/unit/utils.test.js`

---

### 2. **Unit Tests: `tests/unit/services.test.js`**

Tests for API services:
- `productService` - CRUD operations on products
- `authService` - Login, register, logout flows
- `cartService` - Add, update, remove from cart
- API interceptors - Token injection, error handling

✅ **15+ test cases** covering:
- Correct endpoint URLs
- Request payload validation
- Interceptor behavior
- Token management
- 401 error handling

**Run**: `npm run test -- tests/unit/services.test.js`

---

### 3. **Unit Tests: `tests/unit/hooks.test.js`**

Tests for custom React hooks:
- `useAuth()` - Authentication state management
- `useCart()` - Shopping cart operations
- `useWishlist()` - Wishlist management

✅ **18+ test cases** covering:
- Initial state
- Adding/removing items
- Quantity updates
- Duplicate prevention
- State calculations

**Run**: `npm run test -- tests/unit/hooks.test.js`

---

### 4. **Integration Tests: `tests/integration/components.test.js`**

Tests for component interactions:
- **ProductCard** - Display product info, add to cart, wishlist toggle
- **ProductListing** - Filter by category, search functionality, dynamic updates

✅ **16+ test cases** covering:
- Price display with discounts
- Out of stock handling
- Filter operations (category + search)
- Cart operations
- Button state management

**Run**: `npm run test -- tests/integration/components.test.js`

---

### 5. **Integration Tests: `tests/integration/forms.test.js`**

Tests for form flows and user interactions:
- **LoginForm** - Validation, error messages, submission
- **ShoppingCart** - Quantity updates, removal, checkout flow

✅ **16+ test cases** covering:
- Form validation
- Error message display
- Successful submission
- Cart calculations (subtotal, tax, shipping)
- User interactions

**Run**: `npm run test -- tests/integration/forms.test.js`

---

### 6. **E2E Tests: `tests/e2e/user-flows.spec.ts`**

Complete user journey tests with Playwright:

**Test Suites**:
1. **Product Browsing & Shopping** - 10 scenarios
   - View products, search, filter by category
   - Add to cart, update quantity, remove
   - Proceed to checkout

2. **Authentication** - 7 scenarios
   - Login with validation
   - Registration flow
   - Error handling
   - Loading states

3. **Admin Workflows** - 6 scenarios
   - Admin dashboard access
   - Product management (add, edit)
   - Image upload
   - Category management

4. **Protected Routes** - 3 scenarios
   - Unauthorized access redirects
   - Role-based access control
   - Permission enforcement

5. **Mobile Responsiveness** - 3 scenarios
   - Mobile layout
   - Tablet layout
   - Desktop layout

6. **Navigation** - 3 scenarios
   - Page routing
   - Menu navigation
   - Footer links

✅ **32+ E2E test scenarios** covering complete user workflows

**Run**: `npm run e2e`

---

## 📊 Coverage Report

Generate coverage report:

```bash
npm run test:coverage
```

**Current Configuration**:
- Threshold: 70% for lines, functions, branches, statements
- Report formats: text, html, json, lcov

**View report**:
```bash
open coverage/index.html  # macOS
start coverage\index.html # Windows
```

---

## 🚀 How to Use

### Development Workflow

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Run tests in watch mode
npm run test:watch

# Make changes → Tests re-run automatically
# ✅ Instant feedback!
```

### Before Committing

```bash
# Run all unit/integration tests
npm run test:run

# Check coverage
npm run test:coverage

# Run E2E tests
npm run e2e

# If all pass, commit! ✅
```

### For CI/CD Pipeline

```bash
# In your CI/CD config
npm run test:run           # Exit code 0 on success
npm run e2e                # Exit code 0 on success
npm run test:coverage      # Generate coverage.json
```

---

## 📝 Mock Data & API Mocking

### Mock Data Available

All in `tests/mocks/mockData.js`:

```javascript
mockProducts[]    // 5 sample products with prices, images, ratings
mockCategories[]  // 4 product categories
mockUser          // User profile with addresses
mockAdmin         // Admin user
mockOrders[]      // Sample order history
mockWishlist[]    // Sample wishlist items
mockCartItems[]   // Sample cart items
```

### API Endpoints Mocked

All HTTP requests are intercepted by MSW:

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
GET    /api/categories
GET    /api/categories/:slug
POST   /api/categories
GET    /api/orders
POST   /api/orders
GET    /api/wishlist
POST   /api/wishlist
DELETE /api/wishlist/:id
GET    /api/cart
POST   /api/cart
GET    /api/users/:id
PUT    /api/users/:id
```

---

## 🎯 Test Statistics

### Total Test Cases: 95+

| Type | Count | Location |
|------|-------|----------|
| Unit Tests | 26 | `tests/unit/utils.test.js` |
| Service Tests | 15 | `tests/unit/services.test.js` |
| Hook Tests | 18 | `tests/unit/hooks.test.js` |
| Component Tests | 16 | `tests/integration/components.test.js` |
| Form Tests | 16 | `tests/integration/forms.test.js` |
| E2E Tests | 32 | `tests/e2e/user-flows.spec.ts` |
| **Total** | **95+** | - |

### Browsers Tested (E2E)

- ✅ Chromium
- ✅ Firefox
- ✅ WebKit (Safari)
- ✅ Mobile Chrome (Pixel 5)
- ✅ Mobile Safari (iPhone 12)

---

## 📚 Test Categories

### ✅ Unit Tests (Fast)

```bash
npm run test:run      # ~2-5 seconds
npm run test:watch    # Instant re-run on changes
```

Focus: Individual functions, calculations, string formatting

### ✅ Integration Tests (Medium)

```bash
npm run test -- tests/integration/
```

Focus: Component interactions, form validation, filter logic

### ✅ E2E Tests (Thorough)

```bash
npm run e2e           # ~30-60 seconds
npm run e2e:ui        # Interactive mode
```

Focus: Complete user workflows, real browser behavior

---

## 🔍 Debugging Tests

### Vitest UI Dashboard

```bash
npm run test:ui
```

- Visual test runner
- Real-time results
- File filtering
- Coverage visualization

### Playwright Inspector

```bash
npm run e2e:debug
```

- Step through tests
- Inspect DOM
- Take screenshots
- Trace actions

### Print Debug Info

```javascript
import { debug } from '@testing-library/react';

// In your test:
debug(); // Prints full DOM
```

---

## 📋 Checklist to Get Started

- [x] ✅ Install all testing dependencies
- [x] ✅ Create test configuration files
- [x] ✅ Set up MSW for API mocking
- [x] ✅ Create mock data
- [x] ✅ Add 5+ example test files
- [x] ✅ Create comprehensive documentation
- [ ] 📝 Add tests for your components
- [ ] 📝 Run `npm run test:watch` during development
- [ ] 📝 Add E2E tests for critical flows
- [ ] 📝 Integrate with CI/CD pipeline
- [ ] 📝 Monitor coverage reports

---

## 🎓 Learning Resources

### Video Tutorials
- [Vitest Crash Course](https://www.youtube.com/results?search_query=vitest+tutorial)
- [React Testing Library](https://www.youtube.com/results?search_query=react+testing+library)
- [Playwright Tutorial](https://www.youtube.com/results?search_query=playwright+e2e+testing)

### Documentation
- [Vitest Docs](https://vitest.dev/)
- [React Testing Library Docs](https://testing-library.com/)
- [Playwright Docs](https://playwright.dev/)
- [MSW Docs](https://mswjs.io/)

### Articles
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Why E2E Testing](https://www.sitepoint.com/why-e2e-testing/)

---

## 🐛 Troubleshooting

### Tests not running?

1. **Clear node_modules and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Check Node version**:
   ```bash
   node --version  # Should be 18+
   ```

3. **Verify config files exist**:
   - ✅ `vitest.config.js`
   - ✅ `playwright.config.ts`
   - ✅ `tests/setup.js`

### E2E tests failing?

1. **Dev server running**?
   ```bash
   npm run dev  # In separate terminal
   ```

2. **Port 3000 available**?
   ```bash
   npm run dev  # Check for "ready on http://localhost:3000"
   ```

3. **Playwright browsers installed**?
   ```bash
   npx playwright install
   ```

### Coverage not generating?

```bash
# Clear previous coverage
rm -rf coverage/

# Regenerate
npm run test:coverage
```

---

## ✨ Next Steps

1. **Run your first test**:
   ```bash
   npm run test:run
   ```

2. **Try Vitest UI**:
   ```bash
   npm run test:ui
   ```

3. **Write a test for your component**:
   - Copy template from `tests/unit/utils.test.js`
   - Replace with your function/component
   - Run `npm run test:watch`

4. **Setup CI/CD**:
   - Add test scripts to GitHub Actions / GitLab CI
   - Block PR merge if tests fail

5. **Monitor coverage**:
   - Run `npm run test:coverage`
   - Aim for 80%+ coverage
   - Set branch protection rules

---

## 📞 Support

For issues:
1. Check `TESTING_GUIDE.md` for detailed documentation
2. Review example test files in `tests/`
3. Check test configuration in `vitest.config.js`
4. Consult framework documentation

---

**Testing Setup Complete! ✅**

**Status**: Production-ready
**Test Count**: 95+
**Browsers**: 5
**Frameworks**: Vitest + React Testing Library + Playwright
**Last Updated**: November 15, 2025
