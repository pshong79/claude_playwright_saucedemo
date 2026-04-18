// tests/e2e/cart.spec.ts
import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../support/InventoryPage';
import { CartPage } from '../../support/CartPage';

test.describe('Cart', () => {
  let inventory: InventoryPage;
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    inventory = new InventoryPage(page);
    cart = new CartPage(page);
    await inventory.goto();
  });

  test('added items appear in cart', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bolt T-Shirt');
    await inventory.cartLink.click();

    await cart.waitForReady();
    const items = await cart.itemNames();
    expect(items).toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bolt T-Shirt');
  });

  test('removing an item from cart updates the list', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.cartLink.click();

    await cart.waitForReady();
    await cart.removeItem('Sauce Labs Backpack');

    const items = await cart.itemNames();
    expect(items).not.toContain('Sauce Labs Backpack');
  });

  test('cart is empty when no items added', async ({ page }) => {
    await cart.goto();
    const items = await cart.itemNames();
    expect(items).toHaveLength(0);
  });

  test('continue shopping returns to inventory', async ({ page }) => {
    await cart.goto();
    await cart.continueButton.click();
    await expect(page).toHaveURL(/inventory/);
  });
});
