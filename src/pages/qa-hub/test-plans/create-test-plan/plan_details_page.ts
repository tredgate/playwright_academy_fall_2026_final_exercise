import { Locator, Page, expect, test } from "@playwright/test";
import { TestCasesPage } from "./test_cases_page.ts";

export class PlanDetailsPage {
  readonly page: Page;
  private readonly testPlanNameInput: Locator;
  private readonly projectSelect: Locator;
  private readonly descriptionTextArea: Locator;
  private readonly assigneeSelect: Locator;
  private readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.testPlanNameInput = page.locator(
      'input[data-testid="testplan-form-input-name"]',
    );
    this.projectSelect = page.locator(
      'select[data-testid="testplan-form-select-project"]',
    );
    this.descriptionTextArea = page.locator(
      'textarea[data-testid="testplan-form-input-description"]',
    );
    this.assigneeSelect = page.locator(
      'select[data-testid="testplan-form-select-assignee"]',
    );
    this.nextButton = page.locator(
      'button[data-testid="testplan-form-wizard-btn-next"]',
    );
  }

  async fillName(planName: string) {
    await this.testPlanNameInput.fill(planName);
    return this;
  }

  async selectProjectByLabel(projectName: string) {
    await this.projectSelect.selectOption({ label: projectName });
    return this;
  }

  async fillDescription(planDescription: string) {
    await this.descriptionTextArea.fill(planDescription);
    return this;
  }

  async selectAssignee(planAssigneeName: string) {
    await this.assigneeSelect.selectOption({ label: planAssigneeName });
    return this;
  }

  async clickNext() {
    await this.nextButton.click();
    return new TestCasesPage(this.page);
  }

  async fillPlanDetailsForm(
    planName: string,
    projectName: string,
    planDescription: string,
    planAssigneeName: string,
  ) {
    await test.step("Fill Test Plan Form", async () => {
      await this.fillName(planName);
      await this.selectProjectByLabel(projectName);
      await this.fillDescription(planDescription);
      await this.selectAssignee(planAssigneeName);
    });

    return this;
  }
}
