import { type Page, type Locator } from '@playwright/test';
import { LeaveLocators } from '@locators/LeaveLocators';

export class LeavePage {
  readonly page: Page;
  readonly pageHeader: Locator;
  readonly searchButton: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeader   = page.locator(LeaveLocators.pageHeader).first();
    this.searchButton = page.getByRole(LeaveLocators.searchButton.role, { name: LeaveLocators.searchButton.name });
    this.tableRows    = page.locator(LeaveLocators.tableRows);
  }

  async goto() {
    await this.page.goto('/web/index.php/leave/viewLeaveList');
  }

  async search() {
    await this.searchButton.click();
  }
}
