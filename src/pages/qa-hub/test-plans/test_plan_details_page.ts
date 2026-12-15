import { expect, Locator, Page, test } from "@playwright/test";

export class TestPlanDetailsPage {
  readonly page: Page;
  private readonly nameHeader: Locator;
  private readonly projectText: Locator;
  private readonly descriptionText: Locator;
  private readonly assigneeText: Locator;
  private readonly testCasesNumberText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameHeader = page.locator('h1[data-testid="page-header-title"]');
    this.projectText = page.locator(
      'p[data-testid="testplan-detail-text-project"]',
    );
    this.descriptionText = page.locator(
      'p[data-testid="testplan-detail-text-description"]',
    );
    this.assigneeText = page.locator(
      'span[data-testid="testplan-detail-assignee-avatar-role"]',
    );
    this.testCasesNumberText = page.locator(
      'p[data-testid="testplan-detail-stat-total-cases-value"]',
    );
  }

  async assertPlanInformation(
    testPlanName: string,
    projectName: string,
    testPlanDescription: string,
    assigneeRole: string,
    totalTestCaseNumber: string,
  ) {
    await test.step("Test Plan Details Asserts", async () => {
      await expect(
        this.nameHeader,
        "Assert Test Plan Name is Visible",
      ).toBeVisible();
      await expect(
        this.nameHeader,
        "Assert Test Plan Name has Text",
      ).toHaveText(testPlanName);

      await expect(
        this.projectText,
        "Assert Project Name is Visible",
      ).toBeVisible();
      await expect(this.projectText, "Assert Project Name has Text").toHaveText(
        projectName,
      );

      await expect(
        this.descriptionText,
        "Assert Test Plan Description is Visible",
      ).toBeVisible();
      await expect(
        this.descriptionText,
        "Assert Test Plan Description has Text",
      ).toHaveText(testPlanDescription);

      await expect(
        this.assigneeText,
        "Assert Test Plan Assignee is Visible",
      ).toBeVisible();
      await expect(
        this.assigneeText,
        "Assert Test Plan Assignee has Text",
      ).toHaveText(assigneeRole);

      await expect(
        this.testCasesNumberText,
        "Assert Total Number of Test Cases is Visible",
      ).toBeVisible();
      await expect(
        this.testCasesNumberText,
        "Assert Total Number of Test Cases has Text",
      ).toHaveText(totalTestCaseNumber);
    });
    return this;
  }
}
