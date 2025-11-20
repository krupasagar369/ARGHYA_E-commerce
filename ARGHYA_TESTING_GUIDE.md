# ARGHYA Testing Guide - Complete Reference

## Table of Contents

1. [Quick Start](#quick-start)
2. [Test Structure](#test-structure)
3. [Unit Tests](#unit-tests)
4. [Integration Tests](#integration-tests)
5. [E2E Tests](#e2e-tests)
6. [Test Templates](#test-templates)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)
9. [CI/CD Pipeline](#cicd-pipeline)

---

## Quick Start

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
# Watch mode (recommended for development)
npm run test:watch

# Run once
npm run test:run

# View UI dashboard
npm run test:ui

# Generate coverage report
npm run test:coverage

# E2E tests (requires running dev server)
npm run dev        # Terminal 1
npm run e2e        # Terminal 2

# E2E interactive mode
npm run e2e:ui

# E2E debug mode
npm run e2e:debug
```

---

## Test Structure

```
tests/
├── unit/                           # Component & function unit tests
│   ├── arghya-hooks.test.js        # Custom hooks (useAuth, useCart, etc.)
│   ├── arghya-components.test.js   # Component rendering & props
│   └── helpers.test.js             # Utility functions
│
├── integration/                    # Component interaction & flows
│   ├── arghya-auth.test.js         # Authentication flows
│   ├── arghya-shopping.test.js     # Shopping & cart flows
│   └── admin-workflows.test.js     # Admin operations
│
├── e2e/                            # End-to-end user journeys
│   ├── arghya-flows.spec.ts        # Complete user workflows
│   └── smoke-tests.spec.ts         # Critical path testing
│
├── mocks/                          # Mock data & API handlers
│   ├── mockData.js                 # Sample products, users, orders
│   ├── handlers.js                 # MSW API request handlers
│   └── fixtures.ts                 # Playwright test fixtures
│
├── setup.js                        # Global test configuration
└── utils.js                        # Test utilities & helpers
```

---

## Unit Tests

Unit tests focus on individual components and functions in isolation.

### Files

- `tests/unit/arghya-hooks.test.js` - Custom React hooks
- `tests/unit/arghya-components.test.js` - UI component rendering

### Template: Hook Test

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '@hooks/useAuth';

describe('useAuth Hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with null user', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  it('should update state when login succeeds', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('user@example.com', 'password123');
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toBeTruthy();
  });
});
```

### Template: Component Test

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductCard } from '@components/products/ProductCard';

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 1,
    name: 'Premium Gift Set',
    price: 5999,
    discount: 10,
    rating: 4.5,
    inStock: true,
  };

  it('should render product card with name and price', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Premium Gift Set')).toBeInTheDocument();
    expect(screen.getByText('₹5999')).toBeInTheDocument();
  });

  it('should call onAddToCart when button clicked', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);
    
    await user.click(screen.getByRole('button', { name: /Add to Cart/ }));
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  it('should display ARGHYA orange button', () => {
    render(<ProductCard product={mockProduct} />);
    
    const button = screen.getByRole('button', { name: /Add to Cart/ });
    // ARGHYA brand orange: #F47D31
    expect(button).toHaveClass('bg-brand-orange');
  });
});
```

### Running Unit Tests

```bash
npm run test:watch     # Watch mode
npm run test:run       # Run once
npm run test:ui        # Visual dashboard
npm run test:coverage  # Coverage report
```

---

## Integration Tests

Integration tests verify component interactions and complete features working together.

### Files

- `tests/integration/arghya-auth.test.js` - Login, registration, protected routes
- `tests/integration/arghya-shopping.test.js` - Product browsing, cart, checkout

### Template: Authentication Flow

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginPage } from '@app/auth/login';

describe('Login Form Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should complete login flow and store token', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    
    // Fill form
    await user.type(
      screen.getByLabelText(/Email/i),
      'user@example.com'
    );
    await user.type(
      screen.getByLabelText(/Password/i),
      'Password123!'
    );
    
    // Submit
    await user.click(screen.getByRole('button', { name: /Login/i }));
    
    // Verify success
    await waitFor(() => {
      expect(localStorage.getItem('authToken')).toBeTruthy();
      expect(window.location.pathname).toBe('/');
    });
  });

  it('should show error for invalid credentials', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);
    
    await user.type(
      screen.getByLabelText(/Email/i),
      'user@example.com'
    );
    await user.type(
      screen.getByLabelText(/Password/i),
      'WrongPassword'
    );
    
    await user.click(screen.getByRole('button', { name: /Login/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/Invalid credentials/i)).toBeInTheDocument();
    });
  });
});
```

### Template: Shopping Flow

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Shopping Flow', () => {
  it('should add product to cart and update totals', async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);
    
    // Add product
    await user.click(screen.getByRole('button', { name: /Add to Cart/ }));
    
    // Navigate to cart
    await user.click(screen.getByRole('link', { name: /Cart/ }));
    
    await waitFor(() => {
      expect(screen.getByText(/Subtotal/)).toBeInTheDocument();
      expect(screen.getByText(/Tax/)).toBeInTheDocument();
      expect(screen.getByText(/Grand Total/)).toBeInTheDocument();
    });
  });
});
```

---

## E2E Tests

End-to-end tests use Playwright to test complete user journeys in real browsers.

### File

- `tests/e2e/arghya-flows.spec.ts` - Complete workflows across all browsers

### Template: E2E User Journey

```javascript
import { test, expect } from '@playwright/test';

test.describe('Product Browsing E2E', () => {
  test('should search and add product to cart', async ({ page }) => {
    // Navigate to products
    await page.goto('http://localhost:3000/products');
    
    // Search for product
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('Coffee');
    
    // Wait for results
    await page.waitForSelector('[data-testid="product-card"]');
    
    // Verify result contains search term
    const productName = page.locator('[data-testid="product-name"]').first();
    await expect(productName).toContainText('Coffee');
    
    // Add to cart
    await page.locator('button:has-text("Add to Cart")').click();
    
    // Verify cart updates
    const cartCount = page.locator('[data-testid="cart-count"]');
    await expect(cartCount).toContainText('1');
  });
});
```

### Running E2E Tests

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Run E2E tests
npm run e2e              # Run all browsers
npm run e2e:ui          # Interactive mode
npm run e2e:debug       # Debug with inspector

# Run specific test
npx playwright test tests/e2e/arghya-flows.spec.ts

# Run specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# View report
npm run e2e:report
```

### Browser Coverage

Tests run on:
- Chromium (Desktop)
- Firefox (Desktop)
- WebKit/Safari (Desktop)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

---

## Test Templates

### 1. Component Unit Test Template

```javascript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { YourComponent } from '@components/YourComponent';

describe('YourComponent', () => {
  // Setup
  const defaultProps = { /* ... */ };

  it('should render correctly', () => {
    render(<YourComponent {...defaultProps} />);
    // Assert on DOM
  });

  it('should handle user interaction', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    
    render(<YourComponent {...defaultProps} onClick={onClick} />);
    
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalled();
  });

  it('should apply ARGHYA branding', () => {
    render(<YourComponent {...defaultProps} />);
    // Check for ARGHYA colors: brand-orange, brand-purple, brand-navy
  });
});
```

### 2. Hook Unit Test Template

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useYourHook } from '@hooks/useYourHook';

describe('useYourHook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useYourHook());
    expect(result.current.state).toEqual(expectedDefault);
  });

  it('should update state on action', async () => {
    const { result } = renderHook(() => useYourHook());
    
    await act(async () => {
      result.current.action();
    });
    
    expect(result.current.state).toEqual(expectedUpdated);
  });
});
```

### 3. Integration Test Template

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Page } from '@app/page';

describe('Feature Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should complete user workflow', async () => {
    const user = userEvent.setup();
    render(<Page />);
    
    // Step 1
    await user.click(screen.getByRole('button', { name: /Action/ }));
    
    // Step 2
    await waitFor(() => {
      expect(screen.getByText(/Result/)).toBeInTheDocument();
    });
    
    // Verify persistence
    expect(localStorage.getItem('key')).toBeTruthy();
  });
});
```

### 4. E2E Test Template

```javascript
import { test, expect } from '@playwright/test';

test.describe('Feature E2E', () => {
  test('should complete user journey', async ({ page }) => {
    // Navigate
    await page.goto('http://localhost:3000/page');
    
    // Interact
    await page.click('button:has-text("Action")');
    
    // Wait for result
    await page.waitForSelector('[data-testid="result"]');
    
    // Verify
    await expect(page.locator('[data-testid="result"]')).toContainText('Success');
  });
});
```

---

## Best Practices

### 1. Use Semantic Queries

```javascript
// ✓ Good - semantic queries
screen.getByRole('button', { name: /Add/ })
screen.getByLabelText('Email')
screen.getByPlaceholderText('Search')
screen.getByText('Product Name')

// ✗ Avoid - implementation details
screen.getByTestId('add-btn')
screen.getByClassName('btn-primary')
screen.getBySelector('[data-id="123"]')
```

### 2. Wait for Async Updates

```javascript
// ✓ Good - wait for element
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});

// ✓ Good - wait for specific condition
await waitFor(() => {
  expect(input).toHaveValue('expected');
});

// ✗ Avoid - fixed timeout
await new Promise(r => setTimeout(r, 2000));
```

### 3. Test User Behavior

```javascript
// ✓ Good - user actions
const user = userEvent.setup();
await user.type(input, 'text');
await user.click(button);
await user.hover(element);

// ✗ Avoid - implementation details
fireEvent.change(input, { target: { value: 'text' } });
component.instance().setState({ ... });
```

### 4. Use Test Data

```javascript
// ✓ Good - mock data from centralized store
import { mockProducts } from '@tests/mocks/mockData';
const product = mockProducts[0];

// ✓ Good - factory functions
const createProduct = (overrides) => ({
  id: 1,
  name: 'Product',
  price: 999,
  ...overrides,
});

// ✗ Avoid - hardcoded test data
const product = { id: 1, name: 'Test', price: 99 };
```

### 5. Test ARGHYA Specific Features

```javascript
// Test with ARGHYA brand colors
expect(button).toHaveClass('bg-brand-orange');  // #F47D31
expect(heading).toHaveClass('text-brand-navy'); // #0A1727
expect(accent).toHaveClass('bg-brand-purple');  // #6F1F70

// Test Indian currency formatting
expect(screen.getByText('₹5,999.00')).toBeInTheDocument();

// Test with GST (18% tax)
const total = 10000;
const tax = total * 0.18; // ₹1,800
```

### 6. Clean Up Tests

```javascript
describe('Feature', () => {
  beforeEach(() => {
    // Reset state before each test
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    // Clean up if needed
    vi.clearAllMocks();
  });
});
```

---

## Troubleshooting

### Issue: Tests Timeout

**Solution:**
```javascript
// Increase timeout for specific test
it('should load data', async () => {
  // ...
}, { timeout: 20000 });

// Or configure globally in vitest.config.js
testTimeout: 20000
```

### Issue: Element Not Found in DOM

**Solution:**
```javascript
// Wait for element to appear
await waitFor(() => {
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});

// Or use timeout
await screen.findByText('Expected Text', {}, { timeout: 5000 });
```

### Issue: Mocked API Not Working

**Solution:**
```javascript
import { server } from '@tests/setup.js';
import { http, HttpResponse } from 'msw';

// Override handler for specific test
server.use(
  http.post('/api/endpoint', () => {
    return HttpResponse.json({ ... });
  })
);
```

### Issue: E2E Tests Flaky

**Solution:**
```javascript
// Wait for specific condition instead of timeout
await page.waitForSelector('[data-testid="loaded"]');

// Use explicit waits
await page.waitForLoadState('networkidle');

// Set retry for specific test
test('flaky test', async ({ page }) => {
  // ...
}, { retries: 2 });
```

### Issue: localStorage Not Persisting

**Solution:**
```javascript
// localStorage is mocked globally - manually set:
localStorage.setItem('key', 'value');
expect(localStorage.getItem('key')).toBe('value');

// Or configure in tests/setup.js for persistence:
Object.defineProperty(window, 'localStorage', {
  value: (() => {
    let store = {};
    return {
      getItem: (key) => store[key] || null,
      setItem: (key, value) => { store[key] = value; },
      removeItem: (key) => { delete store[key]; },
      clear: () => { store = {}; },
    };
  })(),
});
```

---

## CI/CD Pipeline

### GitHub Actions Configuration

Located at: `.github/workflows/tests.yml`

#### Workflow Stages

```
1. Setup & Lint (ubuntu-latest)
   ├─ Checkout code
   ├─ Setup Node.js 18
   ├─ Install dependencies
   └─ Run ESLint

2. Unit & Integration Tests (ubuntu-latest, Node 18 & 20)
   ├─ Install dependencies
   ├─ Run test:run
   ├─ Generate coverage
   ├─ Upload to Codecov
   └─ Comment on PR

3. Build (ubuntu-latest)
   ├─ Build Next.js app
   └─ Archive artifacts

4. E2E Tests (ubuntu-latest, Chromium/Firefox/WebKit)
   ├─ Start dev server
   ├─ Run Playwright tests
   └─ Upload results

5. Test Summary
   ├─ Compile results
   └─ Update PR status

6. Performance Analysis (PR only)
   └─ Analyze bundle size

7. Preview Deploy (PR only)
   └─ Deploy to Vercel
```

#### Manual Workflow Trigger

```bash
# Push to trigger workflow
git push origin main

# Or use GitHub CLI
gh workflow run tests.yml --ref main
```

#### View Results

1. **GitHub Actions Tab** → Select workflow run
2. **Coverage Reports** → Download `coverage-report` artifact
3. **E2E Reports** → Download `e2e-report` artifact
4. **PR Comments** → Coverage badge posted automatically

---

## Coverage Targets

### Current Thresholds (vitest.config.js)

- **Lines**: 70%
- **Functions**: 70%
- **Branches**: 70%
- **Statements**: 70%

### Improvement Path

```
Phase 1 (Current)    70% coverage
Phase 2 (Month 2)    75% coverage
Phase 3 (Month 3)    80% coverage
Phase 4 (Month 4)    85%+ coverage
```

### Check Coverage

```bash
npm run test:coverage

# View HTML report
open coverage/index.html
```

---

## Testing Checklist for New Components

- [ ] Create component file
- [ ] Write unit tests for props & rendering
- [ ] Write interaction tests for user actions
- [ ] Add integration tests for workflows
- [ ] Add E2E test for user journey
- [ ] Test with ARGHYA colors
- [ ] Test responsive behavior
- [ ] Test error states
- [ ] Add to documentation
- [ ] Achieve 70%+ coverage

---

## Resources

- [Vitest Documentation](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev)
- [Mock Service Worker](https://mswjs.io)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

**Last Updated**: November 15, 2025  
**ARGHYA Testing Framework v1.0**
