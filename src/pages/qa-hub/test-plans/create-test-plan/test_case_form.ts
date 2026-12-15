import { Locator, Page, test } from "@playwright/test";
import { TestCasesPage } from "./test_cases_page.ts";

export class TestCaseForm {
  readonly page: Page;
  private readonly caseNameInput: Locator;
  private readonly prioritySelect: Locator;
  private readonly descriptionTextArea: Locator;
  private readonly preconditionsTextArea: Locator;
  private readonly step1ActionInput: Locator;
  private readonly step1ExpectedResultInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.caseNameInput = page.locator(
      '[data-testid="testplan-form-case-0-name"]',
    );
    this.prioritySelect = page.locator(
      '[data-testid="testplan-form-case-0-priority"]',
    );
    this.descriptionTextArea = page.locator(
      '[data-testid="testplan-form-case-0-description"]',
    );
    this.preconditionsTextArea = page.locator(
      '[data-testid="testplan-form-case-0-preconditions"]',
    );
    this.step1ActionInput = page.locator(
      '[data-testid="testplan-form-case-0-step-0-action"]',
    );
    this.step1ExpectedResultInput = page.locator(
      '[data-testid="testplan-form-case-0-step-0-expected"]',
    );
  }

  async fillName(testCaseName: string) {
    await this.caseNameInput.fill(testCaseName);
    return this;
  }

  async selectPriorityByLabel(testCasePriorityName: string) {
    await this.prioritySelect.selectOption({ label: testCasePriorityName });
    return this;
  }

  async fillDescription(testCaseDescription: string) {
    await this.descriptionTextArea.fill(testCaseDescription);
    return this;
  }

  async fillPreconditons(preconditons: string) {
    await this.preconditionsTextArea.fill(preconditons);
    return this;
  }

  async fillStep1Action(testStep1Action: string) {
    await this.step1ActionInput.fill(testStep1Action);
    return this;
  }

  async fillStep1ExpectedResult(testStep1ExpectedResult: string) {
    await this.step1ExpectedResultInput.fill(testStep1ExpectedResult);
    return this;
  }

  async fillTestCase(
    testCaseName: string,
    testCasePriorityName: string,
    testCaseDescription: string,
    preconditons: string,
    testStep1Action: string,
    testStep1ExpectedResult: string,
  ) {
    await test.step("Fill Test Case Form", async () => {
      await this.fillName(testCaseName);
      await this.selectPriorityByLabel(testCasePriorityName);
      await this.fillDescription(testCaseDescription);
      await this.fillPreconditons(preconditons);
      await this.fillStep1Action(testStep1Action);
      await this.fillStep1ExpectedResult(testStep1ExpectedResult);
    });
    return this;
  }

  async returnToTestCases() {
    return new TestCasesPage(this.page);
  }
}
