import { test, expect } from '@playwright/test';

/**
 * E2E Tests - User Journey: Browse Products and Add to Cart
 */

test.describe('E2E - Product Browsing and Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to shop page before each test
    await page.goto('/shop/products');
  });

  test('should display product listing page with all elements', async ({ page }) => {
    // Check for main page elements
    await expect(page.locator('h1')).toContainText(/Products|Shop/i);

    // Check for filter elements
    await expect(page.locator('[data-testid="search-input"]')).toBeVisible();
    await expect(page.locator('[data-testid="category-select"]')).toBeVisible();

    // Check for at least one product card
    await expect(page.locator('[data-testid^="product-card-"]').first()).toBeVisible();
  });

  test('should search for products', async ({ page }) => {
    const searchInput = page.locator('[data-testid="search-input"]');

    // Search for product
    await searchInput.fill('Coffee');
    await page.waitForLoadState('networkidle');

    // Verify search results
    const productCards = page.locator('[data-testid^="product-card-"]');
    await expect(productCards).toHaveCount(1);

    // Check that product name contains search term
    await expect(page.locator('text=Coffee Mug')).toBeVisible();
  });

  test('should filter by category', async ({ page }) => {
    const categorySelect = page.locator('[data-testid="category-select"]');

    // Select category
    await categorySelect.selectOption('corporate');
    await page.waitForLoadState('networkidle');

    // Verify filtered results
    await expect(page.locator('text=Premium Corporate Gift Set')).toBeVisible();
  });

  test('should add product to cart', async ({ page }) => {
    // Find first product
    const firstProduct = page.locator('[data-testid^="product-card-"]').first();
    const addButton = firstProduct.locator('button', { hasText: /Add to Cart/i });

    // Click add to cart
    await addButton.click();

    // Verify cart update
    const cartSummary = page.locator('[data-testid="cart-summary"]');
    await expect(cartSummary).toContainText('Items in cart: 1');
  });

  test('should add multiple products to cart', async ({ page }) => {
    // Get all add to cart buttons
    const addButtons = page.locator('button', { hasText: /Add to Cart/i });

    // Add first product
    await addButtons.first().click();
    await page.waitForTimeout(300);

    // Add second product
    await addButtons.nth(1).click();
    await page.waitForTimeout(300);

    // Verify cart count
    const cartSummary = page.locator('[data-testid="cart-summary"]');
    await expect(cartSummary).toContainText('Items in cart: 2');
  });

  test('should navigate to cart page', async ({ page }) => {
    // Add product to cart
    const addButton = page.locator('button', { hasText: /Add to Cart/i }).first();
    await addButton.click();

    // Navigate to cart
    await page.goto('/shop/cart');

    // Verify cart page
    await expect(page.locator('[data-testid="shopping-cart"]')).toBeVisible();
    await expect(page.locator('[data-testid="cart-item-"]').first()).toBeVisible();
  });

  test('should update cart item quantity', async ({ page }) => {
    // Go to cart page with mock data
    await page.goto('/shop/cart');

    // Find quantity input for first item
    const quantityInput = page.locator('[data-testid^="quantity-input-"]').first();

    // Update quantity
    await quantityInput.clear();
    await quantityInput.fill('5');

    // Verify update
    await expect(quantityInput).toHaveValue('5');
  });

  test('should remove item from cart', async ({ page }) => {
    // Go to cart page with mock data
    await page.goto('/shop/cart');

    // Get initial item count
    const itemsBefore = await page.locator('[data-testid^="cart-item-"]').count();

    // Remove first item
    const removeButton = page.locator('[data-testid^="remove-btn-"]').first();
    await removeButton.click();

    // Verify item removed (count decreased)
    const itemsAfter = await page.locator('[data-testid^="cart-item-"]').count();
    expect(itemsAfter).toBeLessThan(itemsBefore);
  });

  test('should show correct cart totals', async ({ page }) => {
    // Go to cart with sample items
    await page.goto('/shop/cart');

    // Verify cart totals are displayed
    await expect(page.locator('text=/Subtotal:/i')).toBeVisible();
    await expect(page.locator('text=/Tax.*GST/i')).toBeVisible();
    await expect(page.locator('text=/Shipping:/i')).toBeVisible();
    await expect(page.locator('text=/Grand Total:/i')).toBeVisible();
  });

  test('should proceed to checkout', async ({ page }) => {
    // Go to cart
    await page.goto('/shop/cart');

    // Click checkout button
    const checkoutButton = page.locator('[data-testid="checkout-button"]');
    await checkoutButton.click();

    // Verify navigation to checkout page
    await expect(page).toHaveURL(/\/checkout|\/payment/i);
  });
});

/**
 * E2E Tests - User Journey: Authentication Flow
 */

test.describe('E2E - Authentication Flow', () => {
  test('should navigate to login page', async ({ page }) => {
    await page.goto('/auth/login');

    await expect(page.locator('h1')).toContainText(/Login|Sign In/i);
    await expect(page.locator('[data-testid="email-input"]')).toBeVisible();
    await expect(page.locator('[data-testid="password-input"]')).toBeVisible();
  });

  test('should show validation errors on empty form submission', async ({ page }) => {
    await page.goto('/auth/login');

    // Click submit without filling form
    await page.locator('[data-testid="submit-button"]').click();

    // Verify error messages appear
    await expect(page.locator('text=Email is required')).toBeVisible();
    await expect(page.locator('text=Password is required')).toBeVisible();
  });

  test('should show error for invalid email', async ({ page }) => {
    await page.goto('/auth/login');

    // Fill with invalid email
    await page.locator('[data-testid="email-input"]').fill('invalid-email');
    await page.locator('[data-testid="submit-button"]').click();

    // Verify error
    await expect(page.locator('text=valid email')).toBeVisible();
  });

  test('should show error for short password', async ({ page }) => {
    await page.goto('/auth/login');

    // Fill form with short password
    await page.locator('[data-testid="email-input"]').fill('test@example.com');
    await page.locator('[data-testid="password-input"]').fill('short');
    await page.locator('[data-testid="submit-button"]').click();

    // Verify error
    await expect(page.locator('text=at least 6 characters')).toBeVisible();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    await page.goto('/auth/login');

    // Fill form with valid credentials
    await page.locator('[data-testid="email-input"]').fill('john@example.com');
    await page.locator('[data-testid="password-input"]').fill('password123');

    // Submit form
    await page.locator('[data-testid="submit-button"]').click();

    // Verify navigation to dashboard or home
    await expect(page).toHaveURL(/\/(dashboard|home|user\/dashboard)/);
  });

  test('should display loading state during login', async ({ page }) => {
    // Add custom delay to API response
    await page.route('**/api/auth/login', route => {
      setTimeout(() => route.continue(), 2000);
    });

    await page.goto('/auth/login');

    // Fill and submit
    await page.locator('[data-testid="email-input"]').fill('john@example.com');
    await page.locator('[data-testid="password-input"]').fill('password123');
    await page.locator('[data-testid="submit-button"]').click();

    // Verify loading text appears
    await expect(page.locator('text=Logging in')).toBeVisible();
  });

  test('should navigate to registration page', async ({ page }) => {
    await page.goto('/auth/login');

    // Look for registration link
    const registerLink = page.locator('a', { hasText: /Register|Sign Up/i });
    await registerLink.click();

    // Verify navigation
    await expect(page).toHaveURL(/\/register|\/signup/i);
  });
});

/**
 * E2E Tests - Admin Workflows
 */

test.describe('E2E - Admin Dashboard and Product Management', () => {
  test.beforeEach(async ({ page, context }) => {
    // Set admin auth token in cookies
    await context.addCookies([
      {
        name: 'authToken',
        value: 'mock_admin_token_123',
        url: 'http://localhost:3000',
      },
      {
        name: 'userRole',
        value: 'admin',
        url: 'http://localhost:3000',
      },
    ]);
  });

  test('should access admin dashboard', async ({ page }) => {
    await page.goto('/admin/dashboard');

    // Verify dashboard elements
    await expect(page.locator('h1')).toContainText(/Dashboard|Admin/i);
    await expect(page.locator('[data-testid="stats-card"]').first()).toBeVisible();
  });

  test('should navigate to products management', async ({ page }) => {
    await page.goto('/admin/dashboard');

    // Click on products link
    await page.locator('a', { hasText: /Products/i }).click();

    // Verify navigation
    await expect(page).toHaveURL('/admin/products');
    await expect(page.locator('h1')).toContainText(/Products/i);
  });

  test('should display products list in admin panel', async ({ page }) => {
    await page.goto('/admin/products');

    // Verify products table or list is visible
    await expect(page.locator('table, [data-testid="products-list"]')).toBeVisible();

    // Verify action buttons
    await expect(page.locator('button', { hasText: /Edit|Delete|Add/i }).first()).toBeVisible();
  });

  test('should add new product', async ({ page }) => {
    await page.goto('/admin/products');

    // Click add product button
    await page.locator('button', { hasText: /Add Product/i }).click();

    // Fill form
    await page.locator('input[name="name"]').fill('New Product');
    await page.locator('input[name="price"]').fill('1999');
    await page.locator('textarea[name="description"]').fill('Product description');

    // Submit
    await page.locator('button', { hasText: /Create|Submit/i }).click();

    // Verify success message
    await expect(page.locator('text=/successfully|created/i')).toBeVisible();
  });

  test('should edit product', async ({ page }) => {
    await page.goto('/admin/products');

    // Click edit button on first product
    await page.locator('[data-testid^="edit-btn-"]').first().click();

    // Update fields
    await page.locator('input[name="price"]').clear();
    await page.locator('input[name="price"]').fill('2999');

    // Submit
    await page.locator('button', { hasText: /Save|Update/i }).click();

    // Verify success
    await expect(page.locator('text=/updated|saved/i')).toBeVisible();
  });

  test('should upload carousel image', async ({ page }) => {
    await page.goto('/admin/dashboard');

    // Look for upload section
    const uploadArea = page.locator('[data-testid="image-uploader"]');
    if (await uploadArea.isVisible()) {
      // Set file input
      await uploadArea.locator('input[type="file"]').setInputFiles({
        name: 'carousel.jpg',
        mimeType: 'image/jpeg',
        buffer: Buffer.from('fake image data'),
      });

      // Verify upload success
      await expect(page.locator('text=/uploaded|success/i')).toBeVisible();
    }
  });
});

/**
 * E2E Tests - Protected Routes
 */

test.describe('E2E - Protected Routes and Access Control', () => {
  test('should redirect to login when accessing admin without auth', async ({ page }) => {
    // Clear cookies/storage
    await page.context().clearCookies();

    // Try to access admin page
    await page.goto('/admin/dashboard');

    // Should redirect to login
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('should redirect to login when accessing user dashboard without auth', async ({ page }) => {
    await page.context().clearCookies();

    await page.goto('/user/dashboard');

    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('should redirect to access denied when user tries to access admin', async ({ page, context }) => {
    // Set user role (not admin)
    await context.addCookies([
      {
        name: 'authToken',
        value: 'mock_user_token',
        url: 'http://localhost:3000',
      },
      {
        name: 'userRole',
        value: 'user',
        url: 'http://localhost:3000',
      },
    ]);

    await page.goto('/admin/dashboard');

    // Should redirect to user dashboard or access denied
    expect(
      ['/user/dashboard', '/access-denied'].some(url => page.url().includes(url))
    ).toBeTruthy();
  });
});

/**
 * E2E Tests - Mobile Responsiveness
 */

test.describe('E2E - Mobile Responsiveness', () => {
  test('should display mobile-optimized layout on smartphone', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 }, // iPhone size
    });
    const page = await context.newPage();

    await page.goto('/shop/products');

    // Verify mobile layout
    const mobileNav = page.locator('[data-testid="mobile-menu"]');
    await expect(mobileNav).toBeVisible();

    // Product cards should be full width
    const productCards = page.locator('[data-testid^="product-card-"]');
    if (await productCards.first().isVisible()) {
      const width = await productCards.first().evaluate((el: HTMLElement) => (el as HTMLElement).offsetWidth);
      expect(width).toBeGreaterThan(300);
    }

    await context.close();
  });

  test('should display tablet layout on tablet device', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 768, height: 1024 }, // iPad size
    });
    const page = await context.newPage();

    await page.goto('/shop/products');

    // Verify elements are visible
    await expect(page.locator('[data-testid="search-input"]')).toBeVisible();
    await expect(page.locator('[data-testid^="product-card-"]').first()).toBeVisible();

    await context.close();
  });

  test('should display desktop layout on large screen', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }, // Desktop size
    });
    const page = await context.newPage();

    await page.goto('/shop/products');

    // Verify desktop layout elements
    await expect(page.locator('[data-testid="search-input"]')).toBeVisible();
    await expect(page.locator('[data-testid="category-select"]')).toBeVisible();

    // Multiple product cards should be visible
    const productCards = page.locator('[data-testid^="product-card-"]');
    const count = await productCards.count();
    expect(count).toBeGreaterThan(1);

    await context.close();
  });
});

/**
 * E2E Tests - Navigation
 */

test.describe('E2E - Site Navigation', () => {
  test('should navigate through main pages', async ({ page }) => {
    // Home
    await page.goto('/');
    await expect(page).toHaveURL('/');

    // Products
    await page.locator('a', { hasText: /Products|Shop/i }).click();
    await expect(page).toHaveURL(/\/products|\/shop/);

    // About
    await page.locator('a', { hasText: /About/i }).click();
    await expect(page).toHaveURL('/about');

    // Contact
    await page.locator('a', { hasText: /Contact/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('should display footer with links', async ({ page }) => {
    await page.goto('/');

    const footer = page.locator('footer');
    await expect(footer).toBeVisible();

    // Verify footer links
    const footerLinks = footer.locator('a');
    expect(await footerLinks.count()).toBeGreaterThan(0);
  });

  test('should display header with navigation', async ({ page }) => {
    await page.goto('/');

    const header = page.locator('header');
    await expect(header).toBeVisible();

    // Logo should be clickable
    const logo = header.locator('a[href="/"]').first();
    await expect(logo).toBeVisible();
  });
});
