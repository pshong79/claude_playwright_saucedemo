// tests/guest/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../support/LoginPage';
import { factories } from '../../factories/factories';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('redirects to inventory on valid credentials', async ({ page }) => {
    const user = factories.standardUser();
    await loginPage.login(user.username, user.password);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('shows error for locked-out user', async () => {
    const user = factories.lockedUser();
    await loginPage.login(user.username, user.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(/locked out/i);
  });

  test('shows error on wrong password', async () => {
    await loginPage.login('standard_user', 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(/username and password do not match/i);
  });

  test('shows error on empty username', async () => {
    await loginPage.login('', 'secret_sauce');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(/username is required/i);
  });

  test('shows error on empty password', async () => {
    await loginPage.login('standard_user', '');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(/password is required/i);
  });
});
