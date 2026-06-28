import { test, expect } from '@fixtures/index';
import { Users } from '@data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid credentials → lands on Dashboard', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(Users.admin.username, Users.admin.password);

    await expect(dashboardPage.heading).toBeVisible();
  });

  test('invalid credentials → shows error', async ({ loginPage }) => {
    await loginPage.login(Users.admin.username, 'wrongpassword');

    await expect(loginPage.errorAlert).toContainText('Invalid credentials');
  });

  test('valid login → logout returns to login page', async ({ loginPage, dashboardPage }) => {
    await loginPage.login(Users.admin.username, Users.admin.password);
    await expect(dashboardPage.heading).toBeVisible();

    await dashboardPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
