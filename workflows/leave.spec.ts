import { test, expect } from '@fixtures/index';
import { LeavePage } from '@pages/LeavePage';
import { Users } from '@data/users';

test.describe('Leave Management', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.admin.username, Users.admin.password);
    await loginPage.page.waitForURL('**/dashboard/index');
  });

  test.afterEach(async ({ dashboardPage }) => {
    await dashboardPage.logout();
  });

  test('Leave List page loads with header', async ({ page }) => {
    const leavePage = new LeavePage(page);
    await leavePage.goto();

    await page.getByRole('heading', { name: 'Leave List' }).click();
  });

  test('Search button triggers leave results', async ({ page }) => {
    const leavePage = new LeavePage(page);
    await leavePage.goto();
    await leavePage.search();

    await expect(leavePage.tableRows.first()).toBeVisible();
  });
});
