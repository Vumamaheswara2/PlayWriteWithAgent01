const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'networkidle' });
  const title = await page.title();
  const inputExists = await page.locator('input.new-todo').count();
  const todoListCount = await page.locator('.todo-list li').count();
  const placeholder = await page.locator('input.new-todo').getAttribute('placeholder');
  const formHtml = await page.locator('.new-todo').evaluate(el => el.outerHTML);
  console.log('title:', title);
  console.log('inputExists:', inputExists);
  console.log('placeholder:', placeholder);
  console.log('todoListCount:', todoListCount);
  console.log('inputHtml:', formHtml);
  await browser.close();
})();