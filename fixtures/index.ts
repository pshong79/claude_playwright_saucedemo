// fixtures/index.ts
import { test as base, expect } from '@playwright/test';

// No API token fixture needed for SauceDemo (no REST API),
// but we export a custom `test` here so specs can import from one place
// and we can extend with additional fixtures in the future.
export const test = base;
export { expect };
