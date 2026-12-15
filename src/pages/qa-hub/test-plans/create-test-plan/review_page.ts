import { expect, Locator, Page } from "@playwright/test";
import { TestPlanDetailsPage } from "../test_plan_details_page.ts";

export class ReviewPage {
  readonly page: Page;
  readonly planSummaryHeader: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.planSummaryHeader = page.locator(
      'h3[data-testid="testplan-form-heading-review-summary"]',
    );
    this.submitButton = page.locator(
      'button[data-testid="testplan-form-wizard-btn-submit"]',
    );
  }

  async submit() {
    await expect(
      this.planSummaryHeader,
      "Wait until Review Header is Visible",
    ).toBeVisible();
    await this.submitButton.click();
    return new TestPlanDetailsPage(this.page);
  }
}
