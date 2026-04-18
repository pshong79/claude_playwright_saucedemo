// support/CartPage.ts
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly path = '/cart.html';

  get cartList()       { return this.page.getByTestId('cart-list'); }
  get checkoutButton() { return this.page.getByTestId('checkout'); }
  get continueButton() { return this.page.getByTestId('continue-shopping'); }

  async waitForReady() {
    await expect(this.cartList).toBeVisible();
  }

  /** Returns the names of all items currently in the cart. */
  async itemNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }

  /** Removes an item from the cart by name. */
  async removeItem(productName: string) {
    const slug = productName.toLowerCase().replace(/[\s().]/g, '-').replace(/-+/g, '-').replace(/-$/, '');
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
