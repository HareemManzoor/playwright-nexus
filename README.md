# Playwright Nexus

End-to-end test automation suite for [OrangeHRM](https://opensource-demo.orangehrmlive.com) built with Playwright and TypeScript.

## Tech Stack

- [Playwright](https://playwright.dev) — browser automation
- TypeScript — type-safe test code
- Page Object Model — maintainable selector and action abstraction
- Custom Fixtures — shared authenticated state across tests
- GitHub Actions — CI on every push and pull request

## Project Structure

```
playwright-nexus/
├── .github/workflows/     # CI pipeline
├── data/                  # Test data (credentials, constants)
├── fixtures/              # Custom Playwright fixtures
├── locators/              # Raw selector definitions per page
├── pages/                 # Page Objects (actions built on top of locators)
└── workflows/             # Test specs
```

## Getting Started

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Run a specific suite
npx playwright test workflows/login.spec.ts

# Open interactive UI mode
npm run test:ui

# View last HTML report
npm run report
```

## Environment Variables

Credentials default to the public demo values. Override via environment variables for CI or private environments:

| Variable         | Default    |
|------------------|------------|
| `ADMIN_USERNAME` | `Admin`    |
| `ADMIN_PASSWORD` | `admin123` |

## Test Coverage

| Suite      | Scenarios |
|------------|-----------|
| Login      | Valid login, invalid credentials, logout |
| Employees  | Page load, search by name, Add button visible |
| Leave      | Page load, search returns results |

## CI

Tests run automatically on every push and pull request to `main` via GitHub Actions. The HTML report is uploaded as a build artifact on every run.
