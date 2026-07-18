const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'networkidle' });
  await page.fill('input[name="username"]', 'Admin');
  await page.fill('input[name="password"]', 'admin123');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    page.click('button[type="submit"]')
  ]);
  const url = page.url();
  const containsDashboardText = await page.locator('text=Dashboard').count();
  const pageTitle = await page.title();
  console.log('url:', url);
  console.log('pageTitle:', pageTitle);
  console.log('containsDashboardText:', containsDashboardText);
  await browser.close();
})();