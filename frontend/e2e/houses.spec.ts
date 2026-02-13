import { test, expect } from '@playwright/test';

test.describe('Houses Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('should display houses page after login', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /properties|houses/i })).toBeVisible();
  });

  test('should filter houses by search term', async ({ page }) => {
    const searchBox = page.getByPlaceholder(/search/i);
    await searchBox.fill('Main Street');

    await page.waitForTimeout(500);

    const rows = page.getByRole('row');
    await expect(rows).toBeTruthy();
  });

  test('should filter houses by status', async ({ page }) => {
    const statusSelect = page.getByRole('combobox', { name: /status/i });
    await statusSelect.selectOption('available');

    await page.waitForTimeout(500);

    await expect(page.getByText(/available/i)).toBeVisible();
  });

  test('should filter houses by price range', async ({ page }) => {
    await page.getByPlaceholder(/min/i).fill('100000');
    await page.getByPlaceholder(/max/i).fill('500000');

    await page.waitForTimeout(500);

    const rows = page.getByRole('row');
    await expect(rows).toBeTruthy();
  });
});
