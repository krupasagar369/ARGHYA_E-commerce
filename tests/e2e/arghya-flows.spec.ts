import { test, expect } from '@playwright/test'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'

test.describe('Product Browsing E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL)
  })

  test('browse to products page and display product list', async ({ page }) => {
    await page.click('a[href="/products"]')
    await expect(page).toHaveURL(/.*\/products/)
    await expect(page.locator('[data-testid="product-card"]').first()).toBeVisible()
    const addButton = page.locator('button:has-text("Add to Cart")').first()
    await expect(addButton).toHaveClass(/bg-brand-orange|bg-\[#F47D31\]/)
  })

  test('search products by name', async ({ page }) => {
    await page.goto(`${BASE_URL}/products`)
    const searchInput = page.locator('input[placeholder*="Search"]')
    await searchInput.fill('Coffee')
    await page.waitForSelector('[data-testid="product-card"]')
    const productNames = page.locator('[data-testid="product-name"]')
    const count = await productNames.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < Math.min(count, 3); i++) {
      const name = await productNames.nth(i).textContent()
      expect(name?.toLowerCase()).toContain('coffee')
    }
  })

  test('filter products by category', async ({ page }) => {
    await page.goto(`${BASE_URL}/products`)
    const categoryFilter = page.locator('button:has-text("Corporate")')
    await categoryFilter.click()
    await page.waitForSelector('[data-testid="product-card"]')
    const categoryBadges = page.locator('[data-testid="product-category"]')
    const badgeCount = await categoryBadges.count()
    expect(badgeCount).toBeGreaterThan(0)
  })

  test('display product details modal', async ({ page }) => {
    await page.goto(`${BASE_URL}/products`)
    await page.locator('[data-testid="product-card"]').first().click()
    const modal = page.locator('[role="dialog"]')
    await expect(modal).toBeVisible()
    await expect(modal.locator('text=Premium|Organizer|Mug')).toBeVisible()
    await expect(modal.locator('[data-testid="product-price"]')).toBeVisible()
    await expect(modal.locator('[data-testid="product-rating"]')).toBeVisible()
  })

  test('sort products by price', async ({ page }) => {
    await page.goto(`${BASE_URL}/products`)
    const sortSelect = page.locator('select[data-testid="sort-select"]')
    if (await sortSelect.isVisible()) {
      await sortSelect.selectOption('price-low-to-high')
      await page.waitForLoadState('networkidle')
      const prices = page.locator('[data-testid="product-price"]')
      const priceValues = await prices.allTextContents()
      const numbers = priceValues.map(p => parseInt(p.replace(/[^0-9]/g, '')))
      for (let i = 1; i < numbers.length; i++) {
        expect(numbers[i]).toBeGreaterThanOrEqual(numbers[i - 1])
      }
    }
  })
})

// Add other describe blocks for Cart, Auth, Admin Dashboard, Responsive and Navigation etc. similarly

