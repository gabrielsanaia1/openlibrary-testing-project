import { Page, expect } from '@playwright/test';

export class SearchPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://openlibrary.org', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  async search(query: string) {
    await this.page.getByPlaceholder('Search').fill(query);
    await Promise.all([
      this.page.waitForURL(/search/, { timeout: 30000 }),
      this.page.keyboard.press('Enter'),
    ]);
  }

  async expectResultsPage() {
    await expect(this.page).toHaveURL(/search/, { timeout: 30000 });
  }
}