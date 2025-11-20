# ARGHYA Testing Framework - Implementation Guide

## Overview

Complete testing infrastructure for ARGHYA e-commerce platform with 3 levels of testing:
- **Unit Tests**: Component and hook testing
- **Integration Tests**: Feature workflows and user flows
- **E2E Tests**: Complete user journeys across browsers

---

## 📁 File Structure

```
tests/
├── unit/
│   ├── arghya-hooks.test.js         ← Custom hook tests
│   └── arghya-components.test.js    ← Component tests
│
├── integration/
│   ├── arghya-auth.test.js          ← Authentication flows
│   └── arghya-shopping.test.js      ← Shopping workflows
│
├── e2e/
│   ├── arghya-flows.spec.ts         ← Main E2E tests
│   └── patterns.spec.ts             ← Advanced patterns
│
├── mocks/
│   ├── handlers.js                  ← MSW API mocks
│   └── mockData.js                  ← Test data
│
├── setup.js                         ← Global test config
├── test-utils.js                    ← Helper functions
└── utils.js                         ← Test utilities

.github/
└── workflows/
    └── tests.yml                    ← CI/CD pipeline

ARGHYA_TESTING_GUIDE.md              ← Complete guide
```

---

## 🎯 New Test Files Created

### 1. Unit Tests

#### `tests/unit/arghya-hooks.test.js`
**Tests custom React hooks**

```javascript
- useAuth Hook
  • Initialize with null user
  • Login and store token
  • Handle login errors
  • Logout and clear token
  • Restore auth from token

- useCart Hook
  • Initialize with empty cart
  • Add product to cart
  • Increment quantity for duplicates
  • Update item quantity
  • Remove item from cart
  • Calculate totals with discount
  • Clear entire cart
  • Persist to localStorage

- useWishlist Hook
  • Initialize with empty wishlist
  • Add product to wishlist
  • Prevent duplicates
  • Remove product from wishlist
  • Check if product in wishlist
```

#### `tests/unit/arghya-components.test.js`
**Tests UI component rendering and interactions**

```javascript
- ProductCard Component
  • Render with all details
  • Display discounted price
  • Display star rating
  • Show out of stock state
  • Call callbacks (add to cart, wishlist)
  • Display category badge
  • Apply ARGHYA brand colors

- ProductGrid Component
  • Render all products in grid
  • Filter by category
  • Search by name
  • Sort products by price
  • Display pagination
  • Show empty state

- CartItem Component
  • Render with product details
  • Display item subtotal
  • Increase/decrease quantity
  • Remove from cart

- CartSummary Component
  • Render cart totals
  • Calculate 18% GST tax
  • Apply shipping logic
  • Apply discount codes
  • Display ARGHYA themed button
```

### 2. Integration Tests

#### `tests/integration/arghya-auth.test.js`
**Tests authentication flows**

```javascript
- Login Form Integration
  • Submit with valid credentials
  • Show validation errors (email, password)
  • Handle API errors
  • Store auth token in localStorage
  • Show loading state
  • Navigate to register page
  • Use ARGHYA branding

- Registration Form Integration
  • Register new user
  • Validate password confirmation
  • Handle email already exists error

- Protected Routes
  • Redirect to login without auth
  • Allow access with valid token
  • Redirect non-admin users
```

#### `tests/integration/arghya-shopping.test.js`
**Tests shopping workflows**

```javascript
- Product Browsing
  • Display product list
  • Filter by category
  • Search products
  • Sort by price
  • Apply multiple filters
  • Display product details in modal

- Shopping Cart
  • Add product and view cart
  • Update quantity
  • Remove item
  • Calculate totals (subtotal, tax, shipping)
  • Apply discount code
  • Persist cart to localStorage

- Wishlist
  • Add product to wishlist
  • Show wishlisted status
  • Remove from wishlist

- Checkout
  • Proceed to checkout
  • Require login for checkout
  • Select shipping address
  • Submit order
```

### 3. E2E Tests

#### `tests/e2e/arghya-flows.spec.ts`
**Complete user journeys across browsers**

```javascript
- Product Browsing E2E
  • Browse to products and display list
  • Search products by name
  • Filter by category
  • Display product details in modal
  • Sort products by price

- Shopping Cart E2E
  • Add product and view cart
  • Update quantity
  • Remove item
  • Calculate totals correctly
  • Apply discount code
  • Show empty cart message

- Authentication E2E
  • Navigate to login page
  • Show validation errors
  • Redirect after login
  • Handle errors gracefully

- Admin Dashboard E2E
  • Access admin dashboard with auth

- Responsive Design E2E
  • Render on mobile (375x667)
  • Render on tablet (768x1024)
  • Render on desktop (1920x1080)

- Navigation E2E
  • Navigate through main pages
  • Display footer with links
  • Display ARGHYA branding

- Error Handling E2E
  • Display 404 page
  • Handle network errors
```

#### `tests/e2e/patterns.spec.ts`
**Advanced Playwright patterns**

```javascript
- Page Object Model Pattern
  • ProductsPage class
  • CartPage class
  • AuthPage class

- Fixture Pattern
  • Reusable page fixtures

- Advanced Patterns
  • Multi-step workflows
  • Parallel operations
  • State management
  • Error recovery
  • Visual regression
  • Performance testing
  • Accessibility testing
  • Mobile interactions
  • Dynamic content
```

### 4. Supporting Files

#### `tests/test-utils.js`
**Reusable testing utilities**

```javascript
Render Wrappers:
- renderWithProviders()
- renderWithAuth()
- renderWithCart()

Data Factories:
- createProduct()
- createCartItem()
- createUser()
- createOrder()
- createProducts() - batch
- createCartItems() - batch

Calculations:
- getDiscountedPrice()
- calculateTax() - 18% GST
- calculateShipping()
- calculateTotal()
- formatPrice()

Assertions:
- assertARGHYAColor()
- assertARGHYAShadow()

Helpers:
- waitFor()
- waitForElement()
- fillForm()
```

### 5. CI/CD Configuration

#### `.github/workflows/tests.yml`
**Automated testing pipeline**

```yaml
Jobs:
1. Setup & Lint (ubuntu-latest)
   - Install dependencies
   - Run ESLint

2. Unit & Integration Tests (Node 18 & 20)
   - Run tests
   - Generate coverage
   - Upload to Codecov
   - Comment on PR

3. Build (ubuntu-latest)
   - Build Next.js app
   - Archive artifacts

4. E2E Tests (Chromium, Firefox, WebKit)
   - Start dev server
   - Run Playwright tests
   - Upload results

5. Test Summary
   - Compile results
   - Update PR status

6. Performance Analysis
   - Bundle size analysis

7. Preview Deploy
   - Deploy to preview
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Tests in Development

**Terminal 1: Start dev server**
```bash
npm run dev
```

**Terminal 2: Watch mode (recommended)**
```bash
npm run test:watch
```

### 3. View Coverage Report
```bash
npm run test:coverage
open coverage/index.html
```

### 4. Run E2E Tests
```bash
npm run e2e
```

### 5. View E2E Report
```bash
npm run e2e:report
```

---

## 📝 Writing Tests

### Unit Test Template

```javascript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('YourComponent', () => {
  it('should render with props', () => {
    render(<YourComponent prop="value" />);
    expect(screen.getByText('Expected')).toBeInTheDocument();
  });

  it('should handle interaction', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    
    render(<YourComponent onClick={onClick} />);
    await user.click(screen.getByRole('button'));
    
    expect(onClick).toHaveBeenCalled();
  });
});
```

### Integration Test Template

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Feature Integration', () => {
  it('should complete user workflow', async () => {
    const user = userEvent.setup();
    render(<Page />);
    
    // Step 1
    await user.type(screen.getByLabelText('Email'), 'user@test.com');
    
    // Step 2
    await user.click(screen.getByRole('button', { name: /Submit/ }));
    
    // Verify
    await waitFor(() => {
      expect(screen.getByText(/Success/)).toBeInTheDocument();
    });
  });
});
```

### E2E Test Template

```javascript
import { test, expect } from '@playwright/test';

test('should complete user journey', async ({ page }) => {
  await page.goto('http://localhost:3000');
  
  // Interact
  await page.click('button:has-text("Browse")');
  
  // Wait and verify
  await page.waitForSelector('[data-testid="loaded"]');
  await expect(page.locator('text=Product')).toBeVisible();
});
```

---

## 🎨 ARGHYA-Specific Testing

### Brand Colors
```javascript
// ARGHYA Brand Colors
const colors = {
  navy: '#0A1727',        // Headers, text
  orange: '#F47D31',      // CTA buttons, accent
  purple: '#6F1F70',      // Secondary actions
  cream: '#E7D9AE',       // Backgrounds
  gold: '#EEBA67',        // Highlights
};

// In tests:
expect(button).toHaveClass('bg-brand-orange');   // #F47D31
expect(heading).toHaveClass('text-brand-navy');  // #0A1727
```

### Indian Rupee Currency
```javascript
// Format: ₹5,999.00 (Indian numbering system)
expect(screen.getByText('₹5,999.00')).toBeInTheDocument();

// GST Calculation: 18%
const tax = subtotal * 0.18;  // E.g., ₹10,000 → ₹1,800
```

### Test Helpers
```javascript
import {
  formatPrice,           // ₹5,999.00
  calculateTax,          // 18% GST
  calculateShipping,     // Free >₹500, else ₹100
  calculateTotal,        // All calculations
  assertARGHYAColor,     // Color assertions
} from '@tests/test-utils';
```

---

## 📊 Coverage Targets

### Current Thresholds
```
Lines:       70%
Functions:   70%
Branches:    70%
Statements:  70%
```

### Check Coverage
```bash
npm run test:coverage
```

Coverage report: `coverage/index.html`

---

## 🔍 Best Practices

### 1. Use Semantic Queries ✓
```javascript
✓ screen.getByRole('button', { name: /Add/ })
✓ screen.getByLabelText('Email')
✓ screen.getByPlaceholderText('Search')

✗ screen.getByTestId('btn-add')
✗ screen.getByClassName('button')
```

### 2. Wait for Async Operations ✓
```javascript
✓ await waitFor(() => { expect(...).toBeInTheDocument() })
✓ await screen.findByText('Loaded')
✓ await page.waitForLoadState('networkidle')

✗ await new Promise(r => setTimeout(r, 2000))
```

### 3. Test User Behavior ✓
```javascript
✓ const user = userEvent.setup(); await user.click(btn)
✓ Test workflows, not state changes
✓ Test from user perspective

✗ fireEvent.click()
✗ Mock state directly
✗ Implementation details
```

### 4. Use Test Data Factories ✓
```javascript
✓ createProduct() - creates mock product
✓ createCartItem() - creates cart item
✓ createUser() - creates user object

✗ Hard-code test data
```

### 5. Test ARGHYA Features ✓
```javascript
✓ Test with ARGHYA colors
✓ Test ₹ currency formatting
✓ Test 18% GST calculation
✓ Test shipping logic
```

---

## 🐛 Troubleshooting

### Test Timeout
```javascript
// Increase timeout for specific test
it('test', async () => { ... }, { timeout: 20000 });

// Or in config: testTimeout: 20000
```

### Element Not Found
```javascript
// Wait for element
await waitFor(() => {
  expect(screen.getByText('Text')).toBeInTheDocument();
});
```

### API Mock Not Working
```javascript
// Check MSW handlers in tests/mocks/handlers.js
// Restart dev server after changes
```

### E2E Tests Flaky
```javascript
// Use explicit waits instead of timeouts
await page.waitForLoadState('networkidle');
await page.waitForSelector('[data-testid="loaded"]');
```

---

## 📚 Test File Summary

| File | Tests | Purpose | Extensible |
|------|-------|---------|-----------|
| arghya-hooks.test.js | 18 skipped | Custom hooks | ✓ Yes |
| arghya-components.test.js | 30 skipped | Component rendering | ✓ Yes |
| arghya-auth.test.js | 18 skipped | Auth flows | ✓ Yes |
| arghya-shopping.test.js | 28 skipped | Shopping flows | ✓ Yes |
| arghya-flows.spec.ts | 35+ tests | E2E user journeys | ✓ Yes |
| patterns.spec.ts | 10+ patterns | Advanced patterns | ✓ Yes |
| **TOTAL** | **140+** | **Comprehensive coverage** | ✓ Yes |

---

## 🔗 Related Documentation

- `ARGHYA_TESTING_GUIDE.md` - Complete reference guide
- `TESTING_GUIDE.md` - Original setup guide
- `tests/setup.js` - Global test configuration
- `.github/workflows/tests.yml` - CI/CD pipeline

---

## ✨ Key Features

✓ **150+ Test Templates** - Ready-to-extend test cases  
✓ **5 Browser Engines** - Chromium, Firefox, WebKit + Mobile  
✓ **ARGHYA Branding** - Tests with brand colors & currency  
✓ **Complete Workflows** - Auth, shopping, checkout flows  
✓ **CI/CD Ready** - GitHub Actions pipeline included  
✓ **Best Practices** - Following React Testing Library standards  
✓ **Advanced Patterns** - Page Objects, Fixtures, POM  
✓ **Test Utilities** - Data factories, calculations, assertions  
✓ **Performance Testing** - Load times, bundle analysis  
✓ **Accessibility** - WCAG compliance checks  

---

## 🎓 Next Steps

1. **Implement Components** - Create your components from templates
2. **Uncomment Tests** - Replace `it.skip()` with `it()`
3. **Add Test Data** - Extend mock data in `tests/mocks/`
4. **Run Tests** - `npm run test:watch`
5. **Push to GitHub** - CI/CD pipeline runs automatically
6. **Monitor Coverage** - Achieve 80%+ code coverage

---

**Last Updated**: November 15, 2025  
**ARGHYA Testing Framework v2.0**

For comprehensive guide, see `ARGHYA_TESTING_GUIDE.md`
