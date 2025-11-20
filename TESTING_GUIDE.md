# ARGHYA E-Commerce Testing Guide

Complete testing setup and documentation for the ARGHYA Next.js 14 e-commerce platform.

## 📋 Table of Contents

1. [Testing Framework Setup](#testing-framework-setup)
2. [Running Tests](#running-tests)
3. [Test Structure](#test-structure)
4. [Unit Tests](#unit-tests)
5. [Integration Tests](#integration-tests)
6. [E2E Tests](#e2e-tests)
7. [Mock Data & API Mocking](#mock-data--api-mocking)
8. [Coverage Reports](#coverage-reports)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)

---

## Testing Framework Setup

### Installed Dependencies

```bash
# Unit/Integration Testing
npm install --save-dev vitest @vitest/ui @vitest/coverage-v8 jsdom
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event

# API Mocking
npm install --save-dev msw

# E2E Testing
npm install --save-dev @playwright/test
```

### Configuration Files

- **`vitest.config.js`** - Vitest configuration for unit/integration tests
- **`jest.config.js`** - Alternative Jest configuration (optional)
- **`playwright.config.ts`** - Playwright configuration for E2E tests
- **`tests/setup.js`** - Test environment setup with mock implementations

### Directory Structure

```
tests/
├── unit/                    # Unit tests
│   ├── utils.test.js       # Utility function tests
│   ├── services.test.js    # API service tests
│   └── hooks.test.js       # Custom hook tests
├── integration/            # Integration tests
│   ├── components.test.js  # Component integration tests
│   └── forms.test.js       # Form and flow tests
├── e2e/                    # End-to-end tests
│   └── user-flows.spec.ts  # Complete user journey tests
├── mocks/                  # Mock implementations
│   ├── handlers.js         # MSW request handlers
│   └── mockData.js         # Mock data for testing
├── fixtures/               # Test fixtures (data, constants)
├── setup.js               # Test environment configuration
└── utils.js               # Test utility functions
```

---

## Running Tests

### Unit & Integration Tests (Vitest)

```bash
# Run all tests once
npm run test:run

# Run tests in watch mode (recommended during development)
npm run test:watch

# Run tests with UI dashboard
npm run test:ui

# Run tests with coverage report
npm run test:coverage

# Run specific test file
npm run test -- tests/unit/utils.test.js

# Run tests matching pattern
npm run test -- --grep "formatPrice"
```

### E2E Tests (Playwright)

```bash
# Run all E2E tests
npm run e2e

# Run tests in UI mode (interactive)
npm run e2e:ui

# Run tests in debug mode
npm run e2e:debug

# Run specific test file
npm run e2e -- tests/e2e/user-flows.spec.ts

# View test report
npm run e2e:report

# Run tests against specific browser
npm run e2e -- --project=chromium
npm run e2e -- --project=firefox
npm run e2e -- --project=webkit
```

### Running All Tests

```bash
# Unit/Integration tests + E2E tests
npm run test:run && npm run e2e

# Watch mode for development
npm run test:watch
# (Run E2E separately when ready)
```

---

## Test Structure

### Test File Naming Convention

```
Component/Feature: ComponentName.test.js
Page/Integration: page-name.test.js
E2E Flows: user-flows.spec.ts (for Playwright)
```

### Test Organization

Each test file should follow this structure:

```javascript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('Feature Name', () => {
  // Shared setup
  beforeEach(() => {
    // Setup code
  });

  afterEach(() => {
    // Cleanup code
  });

  describe('Sub-feature', () => {
    it('should do something specific', () => {
      // Arrange
      const data = { /* test data */ };

      // Act
      const result = functionUnderTest(data);

      // Assert
      expect(result).toBe(expectedValue);
    });
  });
});
```

---

## Unit Tests

### Location
`tests/unit/`

### What to Test

1. **Utility Functions** (`utils.test.js`)
   - Input validation
   - Edge cases (empty strings, null, undefined)
   - Output format correctness
   - Decimal handling
   - Special characters

2. **API Services** (`services.test.js`)
   - Correct endpoint URLs
   - Request payload structure
   - Error handling
   - Interceptor behavior
   - Token management

3. **Custom Hooks** (`hooks.test.js`)
   - Initial state
   - State updates
   - Effects execution
   - Callback invocation
   - Edge case handling

### Example: Testing Utility Functions

```javascript
describe('formatPrice', () => {
  it('should format price as INR currency', () => {
    const result = formatPrice(5999);
    expect(result).toBe('₹5,999.00');
  });

  it('should handle large numbers', () => {
    const result = formatPrice(100000);
    expect(result).toBe('₹1,00,000.00');
  });

  it('should format negative numbers', () => {
    const result = formatPrice(-500);
    expect(result).toContain('-');
  });
});
```

### Running Unit Tests

```bash
npm run test -- tests/unit/

# Watch mode
npm run test:watch -- tests/unit/
```

---

## Integration Tests

### Location
`tests/integration/`

### What to Test

1. **Component Integration** (`components.test.js`)
   - Product listing with filters
   - Cart functionality (add, remove, update)
   - Wishlist interactions
   - Search and filtering logic
   - Multi-step interactions

2. **Form Flows** (`forms.test.js`)
   - Form validation
   - Error messages
   - Successful submission
   - User interactions (typing, clicking)
   - Loading states

### Example: Testing Component with User Interaction

```javascript
describe('ProductCard', () => {
  it('should add product to cart when button clicked', async () => {
    const user = userEvent.setup();
    const mockAddToCart = vi.fn();

    render(
      <ProductCard product={mockProduct} onAddToCart={mockAddToCart} />
    );

    const addButton = screen.getByRole('button', { name: /Add to Cart/i });
    await user.click(addButton);

    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
```

### Running Integration Tests

```bash
npm run test -- tests/integration/

# With coverage
npm run test:coverage -- tests/integration/
```

---

## E2E Tests

### Location
`tests/e2e/user-flows.spec.ts`

### What to Test

1. **Complete User Journeys**
   - Browse products → Add to cart → Checkout
   - Search functionality
   - Category filtering
   - Wishlist operations

2. **Authentication Flows**
   - Login/logout
   - Registration
   - Protected routes
   - Unauthorized access handling

3. **Admin Workflows**
   - Login as admin
   - Upload images
   - Manage products/categories
   - View orders

4. **Responsive Design**
   - Mobile layout
   - Tablet layout
   - Desktop layout

5. **Navigation**
   - Page routing
   - Menu navigation
   - Link functionality

### Example: E2E Test

```javascript
test('should add product to cart and checkout', async ({ page }) => {
  // Navigate to products
  await page.goto('/shop/products');

  // Find and click product
  await page.locator('button:has-text("Add to Cart")').first().click();

  // Navigate to cart
  await page.goto('/shop/cart');

  // Verify cart display
  await expect(page.locator('[data-testid="shopping-cart"]')).toBeVisible();

  // Proceed to checkout
  await page.locator('[data-testid="checkout-button"]').click();

  // Verify checkout page
  await expect(page).toHaveURL(/\/checkout/);
});
```

### Running E2E Tests

```bash
# Run all E2E tests (requires dev server running)
npm run e2e

# Interactive UI mode
npm run e2e:ui

# Run single test file
npm run e2e -- tests/e2e/user-flows.spec.ts

# Run specific test
npm run e2e -- --grep "should add product to cart"
```

### E2E Test Requirements

1. **Dev Server Running**
   ```bash
   npm run dev
   ```

2. **Environment Variables Set**
   - `NEXT_PUBLIC_API_URL=http://localhost:8080/api`
   - API mock server running or MSW intercepting

3. **Browsers Installed**
   ```bash
   npx playwright install
   ```

---

## Mock Data & API Mocking

### Mock Data Location
`tests/mocks/mockData.js`

Contains:
- `mockProducts` - Array of product objects
- `mockCategories` - Category data
- `mockUser` - User profile data
- `mockOrders` - Order history
- `mockWishlist` - Wishlist items
- `mockCartItems` - Shopping cart items

### API Mocking (MSW)

**Location**: `tests/mocks/handlers.js`

**How it works**:
- Intercepts HTTP requests during tests
- Returns mock responses without hitting real API
- Configured in `tests/setup.js`

**Example Request Handler**:
```javascript
http.get(`${API_URL}/products`, ({ request }) => {
  const url = new URL(request.url);
  const page = url.searchParams.get('page') || 1;

  return HttpResponse.json({
    success: true,
    data: {
      products: mockProducts,
      total: mockProducts.length,
      page,
    },
  });
}),
```

### Using Mock Data in Tests

```javascript
import { mockProducts, mockUser } from '@mocks/mockData';

describe('Product listing', () => {
  it('should display mock products', () => {
    render(<ProductList products={mockProducts} />);

    mockProducts.forEach(product => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    });
  });
});
```

---

## Coverage Reports

### Generate Coverage Report

```bash
npm run test:coverage
```

### View Coverage Report

After running coverage:
```bash
# HTML report opens in browser
open coverage/index.html

# Or view in terminal
npm run test:coverage -- --reporter=text-summary
```

### Coverage Targets

Current thresholds (set in `vitest.config.js`):
```javascript
lines: 70,
functions: 70,
branches: 70,
statements: 70,
```

### Improving Coverage

1. **Identify uncovered lines**
   - Check coverage report HTML for red lines
   - Add tests for missing branches

2. **Test edge cases**
   - Null/undefined inputs
   - Empty collections
   - Error conditions

3. **Example: Covering all branches**
   ```javascript
   describe('calculateDiscount', () => {
     it('should handle 0% discount', () => {
       expect(calculateDiscount(100, 0)).toBe(100);
     });

     it('should handle 100% discount', () => {
       expect(calculateDiscount(100, 100)).toBe(0);
     });
   });
   ```

---

## Best Practices

### 1. Use Semantic Queries

❌ **Avoid**:
```javascript
screen.getByTestId('submit-button').click();
```

✅ **Prefer**:
```javascript
screen.getByRole('button', { name: /submit/i }).click();
```

### 2. Test User Behavior, Not Implementation

❌ **Avoid**:
```javascript
expect(component.state.count).toBe(1);
```

✅ **Prefer**:
```javascript
await user.click(screen.getByRole('button'));
expect(screen.getByText('Count: 1')).toBeInTheDocument();
```

### 3. Use Async/Await for Async Operations

❌ **Avoid**:
```javascript
it('should fetch data', () => {
  fetch('/api/products');
  // ... assertions
});
```

✅ **Prefer**:
```javascript
it('should fetch data', async () => {
  render(<ProductList />);
  await waitFor(() => {
    expect(screen.getByText('Product')).toBeInTheDocument();
  });
});
```

### 4. Keep Tests Focused

Each test should verify one specific behavior.

```javascript
describe('LoginForm', () => {
  it('should validate email on blur', async () => {
    // ... test only email validation
  });

  it('should validate password on blur', async () => {
    // ... test only password validation
  });

  it('should submit form with valid data', async () => {
    // ... test only submission
  });
});
```

### 5. Use Fixtures for Repeated Data

```javascript
// fixtures/users.js
export const testUsers = {
  admin: { email: 'admin@test.com', role: 'admin' },
  user: { email: 'user@test.com', role: 'user' },
};

// In tests
import { testUsers } from '@fixtures/users';

it('should allow admin to manage products', () => {
  render(<AdminPanel user={testUsers.admin} />);
  // ...
});
```

### 6. Mock External Dependencies

```javascript
const mockApi = vi.fn();
vi.mocked(apiClient).get = mockApi;

mockApi.mockResolvedValueOnce({ data: mockData });
```

### 7. Clean Up After Tests

```javascript
afterEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  sessionStorage.clear();
});
```

---

## Troubleshooting

### Common Issues

#### 1. **"Cannot find module" errors**

**Solution**: Update path aliases in `vitest.config.js`:
```javascript
resolve: {
  alias: {
    '@': path.resolve(__dirname, './src'),
    '@mocks': path.resolve(__dirname, './tests/mocks'),
  },
}
```

#### 2. **Tests timeout**

**Solution**: Increase timeout in `vitest.config.js`:
```javascript
testTimeout: 20000, // 20 seconds
```

#### 3. **MSW not intercepting requests**

**Solution**: Verify `tests/setup.js` is in `setupFiles`:
```javascript
setupFiles: ['./tests/setup.js'],
```

#### 4. **"window is not defined"**

**Solution**: Use `jsdom` environment in `vitest.config.js`:
```javascript
test: {
  environment: 'jsdom',
}
```

#### 5. **Playwright not finding elements**

**Solution**: Add wait conditions:
```javascript
await page.waitForLoadState('networkidle');
await expect(page.locator('[data-testid="product"]')).toBeVisible();
```

#### 6. **API calls failing in tests**

**Solution**: Ensure MSW is set up and handlers are defined:
```bash
npm install msw
npm install --save-dev @vitest/ui # for debugging
```

### Debug Mode

#### Vitest UI

```bash
npm run test:ui
```

#### Playwright Inspector

```bash
npm run e2e:debug
```

#### Print Debug Info

```javascript
import { screen, debug } from '@testing-library/react';

debug(); // Prints DOM to console
screen.debug(screen.getByRole('button')); // Print specific element
```

---

## Sample Test Commands

```bash
# Development workflow
npm run test:watch          # Watch unit/integration tests
npm run dev                 # Run dev server (in another terminal)
npm run e2e:ui             # Run E2E tests in UI mode

# CI/CD Pipeline
npm run test:run           # Run all unit/integration tests
npm run e2e                # Run all E2E tests
npm run test:coverage      # Generate coverage report

# Before commit
npm run lint
npm run test:run
npm run e2e
npm run test:coverage
```

---

## Next Steps

1. **Install all test dependencies** (already done)
2. **Run first test**: `npm run test:run`
3. **Watch tests during development**: `npm run test:watch`
4. **Start adding tests** for your components and pages
5. **Run E2E tests**: `npm run e2e:ui` (requires dev server)
6. **Monitor coverage**: `npm run test:coverage`

---

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [MSW Documentation](https://mswjs.io/)

---

**Last Updated**: November 15, 2025
**Status**: ✅ Complete
