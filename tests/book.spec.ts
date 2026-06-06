import { test, expect } from '@playwright/test';

// [AI-generated]
test('Book detail page loads correctly', async ({ page }) => {
  await page.goto('https://openlibrary.org/works/OL82563W');

  await expect(page).toHaveURL(/works/);
  await expect(page.locator('body')).toBeVisible();
});


// [Student-written]
test('Book without description shows fallback message', async ({ page }) => {
  await page.goto(
    'https://openlibrary.org/works/OL10404321W/Explore_the_world_of_small_animals?edition=key%3A/books/OL13630466M'
  );

  await expect(page.locator('body')).toContainText(
    "This work doesn't have a description yet"
  );
});


// [Student-written]
test('Book page that does not exist should show user-friendly error page', async ({ page }) => {
  await page.goto('https://openlibrary.org/books/OL999999999999');

  await expect(page.locator('body')).toContainText('404 - Page Not Found');
});

