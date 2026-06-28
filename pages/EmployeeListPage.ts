import { type Page, type Locator } from '@playwright/test';
import { EmployeeLocators } from '@locators/EmployeeLocators';

export class EmployeeListPage {
  readonly page: Page;
  readonly pageHeader: Locator;
  readonly employeeNameInput: Locator;
  readonly searchButton: Locator;
  readonly addButton: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader        = page.getByRole(EmployeeLocators.pageHeader.role, { name: EmployeeLocators.pageHeader.name });
    this.employeeNameInput = page.getByRole(EmployeeLocators.employeeNameInput.role, { name: EmployeeLocators.employeeNameInput.name }).first();
    this.searchButton      = page.getByRole(EmployeeLocators.searchButton.role, { name: EmployeeLocators.searchButton.name });
    this.addButton         = page.getByRole(EmployeeLocators.addButton.role, { name: EmployeeLocators.addButton.name });
    this.tableRows         = page.locator(EmployeeLocators.tableRows);
  }

  async goto() {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
  }

  async searchByName(name: string) {

    await this.employeeNameInput.fill(name);
    await this.searchButton.click();
  }
}
