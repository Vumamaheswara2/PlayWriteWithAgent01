import { test, expect } from '@playwright/test';

test('OrangeHRM Admin module access', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');

  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/.*dashboard.*/);

  await page.getByRole('link', { name: 'Admin' }).click();
  await expect(page).toHaveURL(/.*admin.*/);

  await expect(page.getByRole('heading', { name: 'System Users' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
});
