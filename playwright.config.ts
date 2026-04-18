// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

export default defineConfig({
  testDir:       '.',
  fullyParallel: true,
  forbidOnly:    !!process.env.CI,
  retries:       process.env.CI ? 2 : 0,
  workers:       process.env.CI ? 4 : undefined,

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ...(process.env.CI ? [['github'] as [string]] : []),
  ],

  use: {
    testIdAttribute: 'data-test',

    baseURL:           process.env.BASE_URL || 'https://www.saucedemo.com',
    trace:             'on-first-retry',
    screenshot:        'only-on-failure',
    video:             'on-first-retry',
    actionTimeout:     10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    // Auth setup — runs once; saves browser state to .auth/user.json
    {
      name:      'setup',
      testMatch: 'fixtures/auth.setup.ts',
    },

    // E2E tests — Chrome, authenticated via storage state
    {
      name:         'chromium',
      testMatch:    'tests/e2e/**/*.spec.ts',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/user.json',
      },
    },

    // Guest tests — no auth; for login-page and locked-user scenarios
    {
      name:      'guest',
      testMatch: 'tests/guest/**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
