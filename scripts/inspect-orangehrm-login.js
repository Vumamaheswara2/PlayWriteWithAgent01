const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', { waitUntil: 'networkidle' });
  const title = await page.title();
  const inputSelectors = [
    'input[name="username"]',
    'input[name="password"]',
    'button[type="submit"]',
    'button:has-text("Login")'
  ];
  const results = {};
  for (const selector of inputSelectors) {
    results[selector] = {
      count: await page.locator(selector).count(),
      isVisible: await page.locator(selector).isVisible().catch(() => false),
      text: await page.locator(selector).first().textContent().catch(() => null),
      placeholder: await page.locator(selector).first().getAttribute('placeholder').catch(() => null),
    };
  }
  const formHtml = await page.locator('form').first().evaluate(el => el.outerHTML);
  console.log('title:', title);
  console.log(JSON.stringify(results, null, 2));
  console.log('formHtml:', formHtml);
  await browser.close();
})();