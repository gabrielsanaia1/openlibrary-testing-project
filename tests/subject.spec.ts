import { test, expect } from '@playwright/test';

// [Student-written]
test('juvenile literature subject page shows template error bug', async ({ page }) => {
  await page.goto('https://openlibrary.org/subjects/juvenile_literature', {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });

  await expect(page.locator('body')).toContainText('Unable to render this page', {
    timeout: 30000,
  });
});