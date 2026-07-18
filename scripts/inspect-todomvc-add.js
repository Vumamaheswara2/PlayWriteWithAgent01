const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://demo.playwright.dev/todomvc', { waitUntil: 'networkidle' });
  const todoText = 'Learn Playwright CLI automation';
  await page.fill('input.new-todo', todoText);
  await page.press('input.new-todo', 'Enter');
  await page.waitForSelector('.todo-list li');
  const itemCount = await page.locator('.todo-list li').count();
  const firstText = await page.locator('.todo-list li').first().locator('label').textContent();
  const firstHtml = await page.locator('.todo-list li').first().innerHTML();
  const completed = await page.locator('.todo-list li').first().getAttribute('class');
  console.log('itemCount:', itemCount);
  console.log('firstText:', firstText);
  console.log('firstHtml:', firstHtml);
  console.log('firstClass:', completed);
  await browser.close();
})();