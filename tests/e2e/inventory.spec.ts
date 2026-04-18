// tests/e2e/inventory.spec.ts
import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../support/InventoryPage';

test.describe('Inventory', () => {
  let inventory: InventoryPage;

  test.beforeEach(async ({ page }) => {
    inventory = new InventoryPage(page);
    await inventory.goto();
  });

  test('displays all 6 products', async () => {
    const names = await inventory.productNames();
    expect(names).toHaveLength(6);
  });

  test('sorts products by name A→Z', async () => {
    await inventory.sortBy('az');
    const names = await inventory.productNames();
    expect(names).toEqual([...names].sort());
  });

  test('sorts products by name Z→A', async () => {
    await inventory.sortBy('za');
    const names = await inventory.productNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sorts products by price low→high', async () => {
    await inventory.sortBy('lohi');
    const prices = await inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts products by price high→low', async () => {
    await inventory.sortBy('hilo');
    const prices = await inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('cart badge increments when item is added', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    expect(await inventory.cartCount()).toBe(1);

    await inventory.addToCart('Sauce Labs Bike Light');
    expect(await inventory.cartCount()).toBe(2);
  });

  test('Add to Cart button changes to Remove after click', async () => {
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(inventory.removeButton('Sauce Labs Backpack')).toBeVisible();
  });

  test('navigates to product detail on item name click', async ({ page }) => {
    await page.getByTestId('inventory-item-name').first().click();
    await expect(page).toHaveURL(/inventory-item/);
  });

  test('logout returns to login page', async ({ page }) => {
    await inventory.logout();
    await expect(page).toHaveURL('/');
    await expect(page.getByPlaceholder('Username')).toBeVisible();
  });
});
