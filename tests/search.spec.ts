import { test, expect } from '@playwright/test';
import { SearchPage } from './pages/searchPage';

// [AI-generated]
test('search for Book Harry Potter', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();
  await searchPage.search('Harry Potter');

  await searchPage.expectResultsPage();

  await expect(page.locator('body')).toContainText('Harry Potter');
});

// [Student-written]
test('empty search redirects to search page without results', async ({ page }) => {
  await page.goto('https://openlibrary.org');

  await page.getByPlaceholder('Search').press('Enter');

  await expect(page).toHaveURL(/search/);
  await expect(page.locator('body')).toContainText('Search Books');
});


// [AI-generated]
test('searching for Author Charles Darwin returns relevant result', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();
  await searchPage.search('Charles Darwin');

  await searchPage.expectResultsPage();

  await expect(page.locator('body')).toContainText('Charles Darwin');
});


