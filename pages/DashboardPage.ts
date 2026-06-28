import { type Page, type Locator } from '@playwright/test';
import { DashboardLocators } from '@locators/DashboardLocators';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly userDropdown: Locator;
  readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading        = page.getByRole(DashboardLocators.heading.role, { name: DashboardLocators.heading.name });
    this.userDropdown   = page.locator(DashboardLocators.userDropdown);
    this.logoutMenuItem = page.getByRole(DashboardLocators.logoutMenuItem.role, { name: DashboardLocators.logoutMenuItem.name });
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutMenuItem.click();
  }
}
