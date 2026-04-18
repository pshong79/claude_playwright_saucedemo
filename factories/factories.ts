// factories/factories.ts

/**
 * SauceDemo test data factories.
 * All known users are provided by the app — we model them here for clarity.
 */

export type SauceDemoUser = {
  username: string;
  password: string;
};

export type CheckoutInfo = {
  firstName: string;
  lastName:  string;
  postalCode: string;
};

export const factories = {
  /** Standard user — full access */
  standardUser: (): SauceDemoUser => ({
    username: process.env.TEST_USER_USERNAME || 'standard_user',
    password: process.env.TEST_USER_PASSWORD || 'secret_sauce',
  }),

  /** Locked-out user — login should be rejected */
  lockedUser: (): SauceDemoUser => ({
    username: process.env.LOCKED_USER_USERNAME || 'locked_out_user',
    password: process.env.LOCKED_USER_PASSWORD || 'secret_sauce',
  }),

  /** Performance glitch user — same flow but with added latency */
  perfUser: (): SauceDemoUser => ({
    username: process.env.PERF_USER_USERNAME || 'performance_glitch_user',
    password: process.env.PERF_USER_PASSWORD || 'secret_sauce',
  }),

  /** Random checkout info — keeps parallel workers independent */
  checkoutInfo: (overrides: Partial<CheckoutInfo> = {}): CheckoutInfo => ({
    firstName:  'Jane',
    lastName:   `Tester-${Math.random().toString(36).slice(2, 6)}`,
    postalCode: '90210',
    ...overrides,
  }),
};

/** All inventory item names on SauceDemo */
export const PRODUCTS = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
] as const;

export type ProductName = (typeof PRODUCTS)[number];
