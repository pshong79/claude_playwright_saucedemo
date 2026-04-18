// support/LoginPage.ts
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/';

  get usernameInput() { return this.page.getByPlaceholder('Username'); }
  get passwordInput() { return this.page.getByPlaceholder('Password'); }
  get loginButton()   { return this.page.getByRole('button', { name: 'Login' }); }
  get errorMessage()  { return this.page.getByTestId('error'); }

  async waitForReady() {
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
