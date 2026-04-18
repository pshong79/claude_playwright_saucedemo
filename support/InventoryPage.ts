// support/InventoryPage.ts
import { expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly path = '/inventory.html';

  get inventoryContainer() { return this.page.getByTestId('inventory-container'); }
  get sortDropdown()        { return this.page.getByTestId('product-sort-container'); }
  get cartBadge()           { return this.page.getByTestId('shopping-cart-badge'); }
  get cartLink()            { return this.page.getByTestId('shopping-cart-link'); }
  get menuButton()          { return this.page.getByRole('button', { name: 'Open Menu' }); }
  get logoutLink()          { return this.page.getByTestId('logout-sidebar-link'); }

  async waitForReady() {
    await expect(this.inventoryContainer).toBeVisible();
  }

  /** Returns the Add to Cart button for a named product. */
  addToCartButton(productName: string): Locator {
    const slug = productName.toLowerCase().replace(/[\s().]/g, '-').replace(/-+/g, '-').replace(/-$/, '');
    return this.page.getByTestId(`add-to-cart-${slug}`);
  }

  /** Returns the Remove button for a named product. */
  removeButton(productName: string): Locator {
    const slug = productName.toLowerCase().replace(/[\s().]/g, '-').replace(/-+/g, '-').replace(/-$/, '');
    return this.page.getByTestId(`remove-${slug}`);
  }

  async addToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async cartCount(): Promise<number> {
    const badge = this.cartBadge;
    if (!(await badge.isVisible())) return 0;
    return parseInt(await badge.textContent() ?? '0', 10);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  /** Returns all product name strings currently visible on the page. */
  async productNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }

  /** Returns all product prices as numbers. */
  async productPrices(): Promise<number[]> {
    const raw = await this.page.getByTestId('inventory-item-price').allTextContents();
    return raw.map((p) => parseFloat(p.replace('$', '')));
  }
}
