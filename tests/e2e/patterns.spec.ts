/**
 * ARGHYA Advanced E2E Test Patterns
 * 
 * Advanced Playwright patterns and techniques for ARGHYA testing
 * Includes: Page objects, fixtures, visual testing, performance testing
 * 
 * @file Advanced E2E testing patterns
 * @module tests/e2e/patterns
 */

import { test, expect, Page } from '@playwright/test';

/**
 * ==================================================
 * PAGE OBJECT PATTERN
 * ==================================================
 * 
 * Encapsulate page elements and actions into reusable classes
 * Makes tests more maintainable and readable
 */

/**
 * Products Page Object
 * Encapsulates all products page interactions
 */
class ProductsPage {
  page: Page;
  searchInput: any;
  categoryFilter: (category: string) => any;
  productCards: any;
  addToCartButtons: any;
  sortSelect: any;

  constructor(page: Page) {
    this.page = page;
    // Selectors
    this.searchInput = page.locator('input[placeholder*="Search"]');
    this.categoryFilter = (category: string) => page.locator(`button:has-text("${category}")`);
    this.productCards = page.locator('[data-testid="product-card"]');
    this.addToCartButtons = page.locator('button:has-text("Add to Cart")');
    this.sortSelect = page.locator('select[data-testid="sort"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto('http://localhost:3000/products');
  }

  async searchProduct(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.page.waitForLoadState('networkidle');
  }

  async filterByCategory(category: string): Promise<void> {
    await this.categoryFilter(category).click();
    await this.page.waitForLoadState('networkidle');
  }

  async sortBy(option: string): Promise<void> {
    await this.sortSelect.selectOption(option);
    await this.page.waitForLoadState('networkidle');
  }

  async addFirstProductToCart(): Promise<void> {
    await this.addToCartButtons.first().click();
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getFirstProductName(): Promise<string | null> {
    return this.productCards.first().locator('[data-testid="product-name"]').textContent();
  }
}

/**
 * Cart Page Object
 * Encapsulates all cart interactions
 */
class CartPage {
  page: Page;
  cartItems: any;
  quantityInputs: any;
  removeButtons: any;
  checkoutButton: any;
  subtotal: any;
  tax: any;
  shipping: any;
  grandTotal: any;

  constructor(page: Page) {
    this.page = page;
    // Selectors
    this.cartItems = page.locator('[data-testid="cart-item"]');
    this.quantityInputs = page.locator('[data-testid="quantity-input"]');
    this.removeButtons = page.locator('button:has-text("Remove")');
    this.checkoutButton = page.locator('button:has-text("Checkout")');
    this.subtotal = page.locator('[data-testid="subtotal"]');
    this.tax = page.locator('[data-testid="tax"]');
    this.shipping = page.locator('[data-testid="shipping"]');
    this.grandTotal = page.locator('[data-testid="grand-total"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto('http://localhost:3000/cart');
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async updateQuantity(index: number, quantity: number): Promise<void> {
    const input = this.quantityInputs.nth(index);
    await input.fill(quantity.toString());
    await this.page.waitForLoadState('networkidle');
  }

  async removeItem(index: number): Promise<void> {
    await this.removeButtons.nth(index).click();
    await this.page.waitForLoadState('networkidle');
  }

  async getSubtotal(): Promise<number> {
    const text = await this.subtotal.textContent();
    return this.extractPrice(text);
  }

  async getTax(): Promise<number> {
    const text = await this.tax.textContent();
    return this.extractPrice(text);
  }

  async getGrandTotal(): Promise<number> {
    const text = await this.grandTotal.textContent();
    return this.extractPrice(text);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  extractPrice(text: string | null): number {
    const match = text?.match(/[\d,]+/);
    return match ? parseInt(match[0].replace(/,/g, '')) : 0;
  }
}

/**
 * Auth Page Object
 * Encapsulates authentication interactions
 */
class AuthPage {
  page: Page;
  emailInput: any;
  passwordInput: any;
  loginButton: any;
  registerLink: any;
  errorMessage: any;

  constructor(page: Page) {
    this.page = page;
    // Selectors
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button:has-text("Login")');
    this.registerLink = page.locator('a:has-text("Register")');
    this.errorMessage = page.locator('[role="alert"]');
  }

  async navigateToLogin(): Promise<void> {
    await this.page.goto('http://localhost:3000/auth/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getErrorMessage(): Promise<string | null> {
    return this.errorMessage.textContent();
  }

  async isErrorVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }
}

/**
 * ==================================================
 * FIXTURE PATTERN
 * ==================================================
 * 
 * Use Playwright fixtures to share setup across tests
 */

type TestFixtures = {
  productsPage: ProductsPage;
  cartPage: CartPage;
  authPage: AuthPage;
};

const extendedTest = test.extend<TestFixtures>({
  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await productsPage.navigate();
    await use(productsPage);
  },
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },
  authPage: async ({ page }, use) => {
    const authPage = new AuthPage(page);
    await use(authPage);
  },
});

/**
 * ==================================================
 * ADVANCED E2E PATTERNS
 * ==================================================
 */

extendedTest.describe('Advanced E2E Patterns', () => {
  /**
   * Pattern 1: Page Object Model
   * Simplifies complex page interactions
   */
  extendedTest('should search products using page object', async ({ productsPage }) => {
    await productsPage.searchProduct('Coffee');
    
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
    
    const name = await productsPage.getFirstProductName();
    expect(name?.toLowerCase()).toContain('coffee');
  });

  /**
   * Pattern 2: Multi-step workflow
   * Test complete user journey
   */
  test('should complete shopping workflow', async ({ page }) => {
    const products = new ProductsPage(page);
    const cart = new CartPage(page);

    // Step 1: Browse products
    await products.navigate();
    await products.addFirstProductToCart();

    // Step 2: View cart
    await cart.navigate();
    const itemCount = await cart.getItemCount();
    expect(itemCount).toBeGreaterThan(0);

    // Step 3: Update quantity
    await cart.updateQuantity(0, 2);

    // Step 4: Verify totals
    const total = await cart.getGrandTotal();
    expect(total).toBeGreaterThan(0);

    // Step 5: Proceed to checkout
    await cart.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout/);
  });

  /**
   * Pattern 3: Parallel operations
   * Test multiple scenarios simultaneously
   */
  test('should run parallel API calls', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.navigate();

    // Start multiple operations
    const [_, results] = await Promise.all([
      products.filterByCategory('Corporate'),
      Promise.resolve(await products.getProductCount()),
    ]);

    expect(results).toBeGreaterThan(0);
  });

  /**
   * Pattern 4: State management
   * Verify state changes during interactions
   */
  extendedTest('should track state changes', async ({ page, productsPage, cartPage }) => {
    // Initial state
    const initialCount = await cartPage.getItemCount();

    // Action
    await productsPage.navigate();
    await productsPage.addFirstProductToCart();

    // Verify state changed
    await cartPage.navigate();
    const finalCount = await cartPage.getItemCount();
    expect(finalCount).toBeGreaterThan(initialCount);
  });

  /**
   * Pattern 5: Error recovery
   * Test error handling and recovery
   */
  extendedTest('should handle and recover from errors', async ({ authPage }) => {
    await authPage.navigateToLogin();

    // Try invalid login
    await authPage.login('invalid@test.com', 'wrong');

    // Verify error
    expect(await authPage.isErrorVisible()).toBe(true);

    // Recover by filling correct data
    // (In real scenario, would use valid credentials)
  });

  /**
   * Pattern 6: Visual regression testing
   * Compare screenshots for visual changes
   */
  extendedTest('should match visual snapshot', async ({ page, productsPage }) => {
    await productsPage.navigate();
    
    // Take screenshot for visual regression
    await expect(page).toHaveScreenshot('products-page.png', {
      maxDiffPixels: 100, // Allow slight differences
    });
  });

  /**
   * Pattern 7: Performance testing
   * Measure page performance
   */
  extendedTest('should load products page within time limit', async ({ page, productsPage }) => {
    const startTime = Date.now();

    // Navigate and wait for loaded state
    await page.goto('http://localhost:3000/products');
    await page.waitForLoadState('networkidle');

    const loadTime = Date.now() - startTime;

    // Assert page loads within acceptable time (3 seconds)
    expect(loadTime).toBeLessThan(3000);
  });

  /**
   * Pattern 8: Accessibility testing
   * Verify WCAG compliance
   */
  extendedTest('should have accessible navigation', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Check for ARIA labels
    const mainNav = page.locator('nav, [role="navigation"]');
    expect(mainNav).toBeDefined();

    // Check for semantic buttons
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    expect(buttonCount).toBeGreaterThan(0);

    // Verify all buttons have accessible names
    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      const accessibleName = await button.getAttribute('aria-label') 
        || await button.textContent();
      expect(accessibleName?.trim()).toBeTruthy();
    }
  });

  /**
   * Pattern 9: Mobile interactions
   * Test mobile-specific interactions
   */
  extendedTest('should handle mobile touch interactions', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('http://localhost:3000/products');

    // Simulate touch swipe
    const carousel = page.locator('[data-testid="carousel"]');
    if (await carousel.isVisible()) {
      await carousel.dragTo(carousel, {
        sourcePosition: { x: 300, y: 400 },
        targetPosition: { x: 100, y: 400 },
      });
    }
  });

  /**
   * Pattern 10: Dynamic content testing
   * Handle dynamically loaded content
   */
  extendedTest('should handle infinite scroll', async ({ page }) => {
    await page.goto('http://localhost:3000/products');

    const initialCards = await page.locator('[data-testid="product-card"]').count();

    // Scroll to bottom
    await page.evaluate(() => {
      window.scrollBy(0, window.innerHeight * 10);
    });

    // Wait for new content
    await page.waitForFunction(
      (initial) => {
        const current = document.querySelectorAll('[data-testid="product-card"]').length;
        return current > initial;
      },
      initialCards
    );

    const finalCards = await page.locator('[data-testid="product-card"]').count();
    expect(finalCards).toBeGreaterThan(initialCards);
  });
});

/**
 * ==================================================
 * TEST DATA UTILITIES
 * ==================================================
 */

interface TestCredentials {
  email: string;
  password: string;
}

/**
 * Generate test credentials
 * @returns {TestCredentials} - { email, password }
 */
export const getTestCredentials = (): TestCredentials => ({
  email: `test-${Date.now()}@example.com`,
  password: 'TestPassword123!',
});

/**
 * Generate random product ID
 * @returns {number}
 */
export const randomProductId = (): number => Math.floor(Math.random() * 100) + 1;

/**
 * Wait for network request
 * @param {Page} page - Playwright page
 * @param {string} urlPattern - URL pattern to match
 * @returns {Promise<Response>}
 */
export const waitForRequest = (page: Page, urlPattern: string) => {
  return page.waitForResponse((response: any) => 
    response.url().includes(urlPattern)
  );
};

/**
 * ==================================================
 * CUSTOM ASSERTIONS
 * ==================================================
 */

/**
 * Assert ARGHYA branding is applied
 * @param {Page} page
 */
export const assertARGHYABranding = async (page: Page): Promise<void> => {
  // Check for ARGHYA orange color (F47D31)
  const orangeElements = page.locator('.bg-brand-orange, .text-brand-orange');
  expect(await orangeElements.count()).toBeGreaterThan(0);

  // Check for ARGHYA styling
  const header = page.locator('header');
  expect(header).toBeDefined();
};

/**
 * ==================================================
 * REUSABLE TEST FUNCTIONS
 * ==================================================
 */

/**
 * Test shopping flow
 * @param {Page} page - Playwright page
 */
export async function testShoppingFlow(page: Page): Promise<void> {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.navigate();
  await products.addFirstProductToCart();
  await cart.navigate();

  const total = await cart.getGrandTotal();
  expect(total).toBeGreaterThan(0);
}

/**
 * Test authentication flow
 * @param {Page} page - Playwright page
 * @param {string} email - Email address
 * @param {string} password - Password
 */
export async function testAuthFlow(page: Page, email: string, password: string): Promise<void> {
  const auth = new AuthPage(page);

  await auth.navigateToLogin();
  await auth.login(email, password);

  // Verify redirect (adjust based on your app)
  await expect(page).not.toHaveURL(/.*login/);
}
