import { test, expect } from '@fixtures/index';
import { EmployeeListPage } from '@pages/EmployeeListPage';
import { Users } from '@data/users';

test.describe('Employee Management', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(Users.admin.username, Users.admin.password);
    await loginPage.page.waitForURL('**/dashboard/index');
  });

  test.afterEach(async ({ dashboardPage }) => {
    await dashboardPage.logout();
  });

  test('Employee List page loads with header', async ({ page }) => {
    const employeePage = new EmployeeListPage(page);
    await employeePage.goto();

    await expect(employeePage.pageHeader).toHaveText('Employee Information');
  });

  test('search by name returns results', async ({ page }) => {
    const employeePage = new EmployeeListPage(page);
    await employeePage.goto();
    await employeePage.searchByName('Emily');

    await expect(employeePage.tableRows.first()).toBeVisible();
  });

  test('Add Employee button is visible', async ({ page }) => {
    const employeePage = new EmployeeListPage(page);
    await employeePage.goto();

    await expect(employeePage.addButton).toBeVisible();
  });
});
