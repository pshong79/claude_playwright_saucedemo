# SauceDemo Playwright Test Suite

End-to-end tests for [saucedemo.com](https://www.saucedemo.com) built with Playwright + TypeScript.

---

Note: With the expection of this note, this project was completely generated using Claude Code.
The skill is a work-in-progress as I explore and experiment leveraging AI with test automation.

---

## Quick Start

```bash
npm install
npx playwright install chromium
npm test
```

## Project Structure

```
saucedemo-playwright/
├── .auth/                        # gitignored — saved browser auth state
├── .env.test                     # env vars (credentials, base URL)
├── .github/workflows/
│   └── playwright.yml            # CI pipeline
├── factories/
│   └── factories.ts              # test data (users, checkout info, product names)
├── fixtures/
│   ├── auth.setup.ts             # one-time login → .auth/user.json
│   └── index.ts                  # custom test export
├── helpers/
│   └── api.ts                    # waitForCondition, randomFrom
├── support/
│   ├── BasePage.ts               # abstract base — all POMs extend this
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
└── tests/
    ├── guest/
    │   └── login.spec.ts         # unauthenticated login scenarios
    └── e2e/
        ├── inventory.spec.ts     # product listing, sorting, add to cart
        ├── cart.spec.ts          # cart management
        └── checkout.spec.ts     # full checkout flow + validation
```

## Scripts

| Command | What it does |
|---|---|
| `npm test` | All tests (auth setup → guest → e2e) |
| `npm run test:e2e` | Authenticated E2E tests only |
| `npm run test:headed` | Run with visible browser |
| `npm run test:debug` | Step through with Playwright Inspector |
| `npm run test:report` | Open last HTML report |
| `npm run auth:setup` | Re-run auth setup only |

## Test Projects

| Project | Matches | Auth |
|---|---|---|
| `setup` | `fixtures/auth.setup.ts` | Logs in, saves `.auth/user.json` |
| `chromium` | `tests/e2e/**` | Reuses saved storage state |
| `guest` | `tests/guest/**` | No auth — raw browser |

## Auth Strategy

Login runs once in `fixtures/auth.setup.ts` and saves browser state to `.auth/user.json`.
All E2E workers load that state directly — no login UI per test, no flaky auth flows.

Guest tests (`tests/guest/`) intentionally skip auth so login-page edge cases can be tested against a clean session.

## SauceDemo Users

All users share the password `secret_sauce`. The `.env.test` file models each one:

| Username | Behaviour |
|---|---|
| `standard_user` | Full access — used for all happy-path tests |
| `locked_out_user` | Login rejected — tested in `login.spec.ts` |
| `performance_glitch_user` | Delayed responses — useful for timeout testing |
| `problem_user` | Broken images / UI bugs — useful for visual regression |

## CI

Tests run on every push to `main`/`develop` and on PRs targeting `main`.
Add credentials as GitHub repository secrets (see `.github/workflows/playwright.yml`).
