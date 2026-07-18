import { test, expect } from '@playwright/test';

test('OrangeHRM login redirects to dashboard and shows Dashboard heading', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const usernameInput = page.getByPlaceholder('Username');
  const passwordInput = page.getByPlaceholder('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(usernameInput).toBeVisible();
  await expect(passwordInput).toBeVisible();
  await expect(loginButton).toBeVisible();

  await usernameInput.fill('Admin');
  await passwordInput.fill('admin123');

  await Promise.all([
    page.waitForURL(/dashboard/),
    loginButton.click(),
  ]);

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
