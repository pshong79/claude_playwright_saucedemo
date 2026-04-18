// tests/e2e/checkout.spec.ts
import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../support/InventoryPage';
import { CartPage } from '../../support/CartPage';
import { CheckoutPage } from '../../support/CheckoutPage';
import { factories } from '../../factories/factories';

test.describe('Checkout', () => {
  let inventory: InventoryPage;
  let cart: CartPage;
  let checkout: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    inventory = new InventoryPage(page);
    cart = new CartPage(page);
    checkout = new CheckoutPage(page);

    // Add a product and navigate to checkout
    await inventory.goto();
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.cartLink.click();
    await cart.checkout();
  });

  test('completes full checkout flow', async ({ page }) => {
    const info = factories.checkoutInfo();

    await checkout.continueToOverview(info);
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkout.finish();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkout.confirmationHeader).toBeVisible();
    await expect(checkout.confirmationHeader).toContainText(/thank you/i);
  });

  test('shows error when first name is missing', async () => {
    await checkout.fillInfo({ firstName: '', lastName: 'Tester', postalCode: '90210' });
    await checkout.continueButton.click();
    await expect(checkout.errorMessage).toBeVisible();
    await expect(checkout.errorMessage).toContainText(/first name/i);
  });

  test('shows error when last name is missing', async () => {
    await checkout.fillInfo({ firstName: 'Jane', lastName: '', postalCode: '90210' });
    await checkout.continueButton.click();
    await expect(checkout.errorMessage).toBeVisible();
    await expect(checkout.errorMessage).toContainText(/last name/i);
  });

  test('shows error when postal code is missing', async () => {
    await checkout.fillInfo({ firstName: 'Jane', lastName: 'Tester', postalCode: '' });
    await checkout.continueButton.click();
    await expect(checkout.errorMessage).toBeVisible();
    await expect(checkout.errorMessage).toContainText(/postal code/i);
  });

  test('cancel on step one returns to cart', async ({ page }) => {
    await checkout.cancelButton.click();
    await expect(page).toHaveURL(/cart/);
  });

  test('overview shows item total and tax', async ({ page }) => {
    const info = factories.checkoutInfo();
    await checkout.continueToOverview(info);

    await expect(checkout.summarySubtotal).toBeVisible();
    await expect(checkout.summaryTax).toBeVisible();
    await expect(checkout.summaryTotal).toBeVisible();
  });

  test('back home after completion returns to inventory', async ({ page }) => {
    const info = factories.checkoutInfo();
    await checkout.continueToOverview(info);
    await checkout.finish();

    await checkout.backHomeButton.click();
    await expect(page).toHaveURL(/inventory/);
  });
});
