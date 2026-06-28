# fixtures/

This folder wires Playwright's test runner to the project's Page Object Models so tests can use them without any setup boilerplate.

---

## `index.ts`

**What it does:** Extends Playwright's base `test` object with custom fixtures and re-exports `expect`.

| Fixture | Type | What you get |
|---|---|---|
| `loginPage` | `LoginPage` | Ready-to-use Login page object |
| `dashboardPage` | `DashboardPage` | Ready-to-use Dashboard page object |

**Why it exists:** Instead of calling `new LoginPage(page)` inside every test, you declare `{ loginPage }` as a parameter and Playwright injects it automatically.

**How to import in tests:**
```ts
import { test, expect } from '@fixtures/index';

test('example', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  // loginPage and dashboardPage are already instantiated
});
```

---

## Project structure overview

The fixture ties together all other layers of this project. Here is how each folder and file relates:

```
playwright-nexus/
├── fixtures/
│   └── index.ts          ← YOU ARE HERE — injects page objects into tests
│
├── pages/                ← Page Object Models (actions & locator bindings)
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── EmployeeListPage.ts
│   └── LeavePage.ts
│
├── locators/             ← Raw selector definitions (no Playwright logic)
│   ├── LoginLocators.ts
│   ├── DashboardLocators.ts
│   ├── EmployeeLocators.ts
│   └── LeaveLocators.ts
│
├── data/
│   └── users.ts          ← Test credentials (reads from env vars with fallbacks)
│
├── workflows/            ← Test specs grouped by feature
│   ├── login.spec.ts
│   ├── employee.spec.ts
│   └── leave.spec.ts
│
└── playwright.config.ts  ← Global Playwright configuration
```

---

## pages/

Each page class wraps a Playwright `Page`, binds locators on construction, and exposes high-level action methods.

| File | Covers | Key methods |
|---|---|---|
| `LoginPage.ts` | `/auth/login` | `goto()`, `login(username, password)` |
| `DashboardPage.ts` | `/dashboard/index` | `logout()` |
| `EmployeeListPage.ts` | `/pim/viewEmployeeList` | `goto()`, `searchByName(name)` |
| `LeavePage.ts` | `/leave/viewLeaveList` | `goto()`, `search()` |

---

## locators/

Plain objects that hold selectors — no Playwright imports, no logic. Keeping selectors here means a UI change only requires editing one file.

| File | Selectors for |
|---|---|
| `LoginLocators.ts` | Username input, password input, login button, error alert |
| `DashboardLocators.ts` | Dashboard heading, user dropdown, logout menu item |
| `EmployeeLocators.ts` | Page header, employee name input, search/add buttons, table rows |
| `LeaveLocators.ts` | Page header, search button, table rows, leave type dropdown |

---

## data/

| File | What it holds |
|---|---|
| `users.ts` | `Users.admin` — username and password, sourced from `ADMIN_USERNAME` / `ADMIN_PASSWORD` env vars with hardcoded fallbacks for local runs |

---

## workflows/

Test specs grouped by feature. Every spec imports `{ test, expect }` from `@fixtures/index` to get the injected page objects.

| File | What it tests |
|---|---|
| `login.spec.ts` | Valid login lands on Dashboard; invalid credentials show error; logout returns to login page |
| `employee.spec.ts` | Employee List page loads; search by name returns results; Add button is visible |
| `leave.spec.ts` | Leave List page loads with header; Search button triggers leave results |

---

## playwright.config.ts

Global runner configuration:

| Setting | Value |
|---|---|
| `testDir` | `./workflows` |
| `baseURL` | `https://opensource-demo.orangehrmlive.com` |
| `reporter` | HTML |
| `fullyParallel` | `true` |
| `retries` | 2 on CI, 0 locally |
| `trace` | Captured on first retry |
| `screenshot` | Captured on failure |
| Browsers | Chromium, Firefox, WebKit |
