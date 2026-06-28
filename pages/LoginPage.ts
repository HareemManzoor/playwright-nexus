import { type Page, type Locator } from '@playwright/test';
import { LoginLocators } from '@locators/LoginLocators';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder(LoginLocators.usernameInput.placeholder);
    this.passwordInput = page.getByPlaceholder(LoginLocators.passwordInput.placeholder);
    this.loginButton   = page.getByRole(LoginLocators.loginButton.role, { name: LoginLocators.loginButton.name });
    this.errorAlert    = page.locator(LoginLocators.errorAlert);
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
