import { Locator, Page } from "@playwright/test";
import { PlanDetailsPage } from "./create-test-plan/plan_details_page.ts";

export class TestPlansPage {
  readonly page: Page;
  readonly newTestPlanButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTestPlanButton = page.locator(
      'a[data-testid="testplan-list-btn-new"]',
    );
  }

  async clickNewTestPlan() {
    await this.newTestPlanButton.click();
    return new PlanDetailsPage(this.page);
  }
}
