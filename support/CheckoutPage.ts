// support/CheckoutPage.ts
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import type { CheckoutInfo } from '../factories/factories';

export class CheckoutPage extends BasePage {
  // We cover both checkout steps in one POM
  readonly path = '/checkout-step-one.html';

  // Step one — info
  get firstNameInput() { return this.page.getByPlaceholder('First Name'); }
  get lastNameInput()  { return this.page.getByPlaceholder('Last Name'); }
  get postalInput()    { return this.page.getByPlaceholder('Zip/Postal Code'); }
  get continueButton() { return this.page.getByTestId('continue'); }
  get cancelButton()   { return this.page.getByTestId('cancel'); }
  get errorMessage()   { return this.page.getByTestId('error'); }

  // Step two — overview
  get finishButton()        { return this.page.getByTestId('finish'); }
  get summaryTotal()        { return this.page.getByTestId('total-label'); }
  get summarySubtotal()     { return this.page.getByTestId('subtotal-label'); }
  get summaryTax()          { return this.page.getByTestId('tax-label'); }

  // Confirmation
  get confirmationHeader()  { return this.page.getByTestId('complete-header'); }
  get backHomeButton()      { return this.page.getByTestId('back-to-products'); }

  async waitForReady() {
    // Works for both step-one and step-two depending on current URL
    await this.page.waitForLoadState('networkidle');
  }

  async fillInfo(info: CheckoutInfo) {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalInput.fill(info.postalCode);
  }

  async continueToOverview(info: CheckoutInfo) {
    await this.fillInfo(info);
    await this.continueButton.click();
    await expect(this.page).toHaveURL(/checkout-step-two/);
  }

  async finish() {
    await this.finishButton.click();
    await expect(this.page).toHaveURL(/checkout-complete/);
  }

  async totalAmount(): Promise<number> {
    const text = await this.summaryTotal.textContent() ?? '';
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : NaN;
  }
}
