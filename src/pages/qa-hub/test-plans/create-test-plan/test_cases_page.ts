import { Locator, Page } from "@playwright/test";
import { TestCaseForm } from "./test_case_form.ts";
import { ReviewPage } from "./review_page.ts";

export class TestCasesPage {
  private readonly page: Page;
  private readonly addTestCaseButton: Locator;
  private readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addTestCaseButton = page.locator(
      'button[data-testid="testplan-form-btn-add-case"]',
    );
    this.nextButton = page.locator(
      'button[data-testid="testplan-form-wizard-btn-next"]',
    );
  }

  async clickAddTestCase() {
    await this.addTestCaseButton.click();
    return new TestCaseForm(this.page);
  }

  async clickNext() {
    await this.nextButton.click();
    return new ReviewPage(this.page);
  }
}
