import { Locator, Page } from "@playwright/test";
import { TestPlansPage } from "./test-plans/test_plans_page.ts";

export class DashboardPage {
  readonly page: Page;
  readonly testPlansButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.testPlansButton = page.locator(
      'a[data-testid="sidebar-link-test-plans"]',
    );
  }

  async clickTestPlans() {
    await this.testPlansButton.click();
    return new TestPlansPage(this.page);
  }
}
