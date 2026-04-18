// support/BasePage.ts
import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  /** Relative path used by goto() */
  abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(options?: Parameters<Page['goto']>[1]) {
    await this.page.goto(this.path, options);
    await this.waitForReady();
  }

  /** Override to assert a stable "page ready" signal. */
  async waitForReady() {
    await this.page.waitForLoadState('networkidle');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(new RegExp(this.path.replace(/\//g, '\\/')));
  }
}
