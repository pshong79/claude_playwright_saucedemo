// fixtures/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import * as path from 'path';

const authFile = path.join(__dirname, '../.auth/user.json');

setup('authenticate as standard_user', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill(process.env.TEST_USER_USERNAME!);
  await page.getByPlaceholder('Password').fill(process.env.TEST_USER_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();

  // Confirm we landed on the inventory page
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByTestId('inventory-container')).toBeVisible();

  await page.context().storageState({ path: authFile });
});
