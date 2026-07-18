import { test, expect } from '@playwright/test';

test('add todo flow on TodoMVC', async ({ page }) => {
  // Navigate to TodoMVC
  await page.goto('https://demo.playwright.dev/todomvc');
  
  // Wait for the page to load
  await page.waitForLoadState('networkidle');
  
  // Take a screenshot of the initial state
  await page.screenshot({ path: 'test-results/todomvc-initial.png' });
  
  // Find and fill the input field for new todo
  const todoInput = page.locator('input.new-todo');
  
  // Type a new todo item
  const todoText = 'Learn Playwright CLI automation';
  await todoInput.fill(todoText);
  
  // Take a screenshot after typing
  await page.screenshot({ path: 'test-results/todomvc-after-typing.png' });
  
  // Press Enter to add the todo
  await todoInput.press('Enter');
  
  // Wait a moment for the todo to be added
  await page.waitForTimeout(500);
  
  // Take a screenshot after adding
  await page.screenshot({ path: 'test-results/todomvc-after-adding.png' });
  
  // Verify the todo was added to the list
  const todoItem = page.locator(`text=${todoText}`);
  await expect(todoItem).toBeVisible();
  
  // Verify the todo appears in the list
  const todoList = page.locator('.todo-list li');
  const count = await todoList.count();
  expect(count).toBeGreaterThan(0);
  
  console.log(`✓ Successfully added todo: "${todoText}"`);
  console.log(`✓ Total todos in list: ${count}`);
});
