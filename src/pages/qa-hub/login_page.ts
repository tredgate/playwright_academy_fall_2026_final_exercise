import { Locator, Page, test } from "@playwright/test";
import { DashboardPage } from "./dashboard_page.ts";

export class LoginPage {
  private readonly page: Page;
  private readonly url =
    "https://tredgate-training-qa-hub-74e558f9052f.herokuapp.com";
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator(
      'input[data-testid="login-input-username"]',
    );
    this.passwordInput = page.locator(
      'input[data-testid="login-input-password"]',
    );
    this.signInButton = page.locator('button[data-testid="login-btn-submit"]');
  }

  async open() {
    await this.page.goto(this.url);
    return this;
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLogin() {
    await this.signInButton.click();
    return new DashboardPage(this.page);
  }

  async login(username: string, password: string) {
    await test.step("Login to QA Hub", async () => {
      await this.fillUsername(username);
      await this.fillPassword(password);
      await this.clickLogin();
    });
    return new DashboardPage(this.page);
  }
}
