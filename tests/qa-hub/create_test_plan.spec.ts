import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { LoginPage } from "../../src/pages/qa-hub/login_page.ts";

test("Create and Check Test Plan", { tag: "@actions" }, async ({ page }) => {
  const testPlanName = "PETR_TEST_PLAN_" + faker.number.int({ max: 1_000 });
  const testCaseName = "TEST_CASE_" + faker.number.int({ max: 1_000 });
  const projectName = "Project Phoenix";
  const testPlanDescription = "Test Plan Description";
  const testPlanAssignee = "Laura Lead";
  const testPlanAssigneeRole = "Lead";
  const testCasePriority = "High";
  const testCaseDescription = "Test Case Description";
  const testCasePreconditions = "Test Preconditions";
  const testStepAction = "Akce testu";
  const testStepExpecteResult = "Očekávaný výsledek";
  const totalTestCases = "1";
  const username = process.env.QAHUB_USERNAME as string;
  const password = process.env.QAHUB_PASSWORD as string;
  const loginPage = new LoginPage(page);

  await loginPage
    .open()
    .then((login) => login.login(username, password))
    .then((dashboard) => dashboard.clickTestPlans())
    .then((testPlans) => testPlans.clickNewTestPlan())
    .then((planDetails) => planDetails.fillName(testPlanName))
    .then((planDetails) => planDetails.fillDescription(testPlanDescription))
    .then((planDetails) => planDetails.selectProjectByLabel(projectName))
    .then((planDetails) => planDetails.selectAssignee(testPlanAssignee))
    .then((planDetails) => planDetails.clickNext())
    .then((testCases) => testCases.clickAddTestCase())
    .then((testCase) => testCase.fillName(testCaseName))
    .then((testCase) => testCase.fillDescription(testCaseDescription))
    .then((testCase) => testCase.fillPreconditons(testCasePreconditions))
    .then((testCase) => testCase.selectPriorityByLabel(testCasePriority))
    .then((testCase) => testCase.fillStep1Action(testStepAction))
    .then((testCase) => testCase.fillStep1ExpectedResult(testStepExpecteResult))
    .then((testCase) => testCase.returnToTestCases())
    .then((testCase) => testCase.clickNext())
    .then((review) => review.submit())
    .then((testPlanDetails) =>
      testPlanDetails.assertPlanInformation(
        testPlanName,
        projectName,
        testPlanDescription,
        testPlanAssigneeRole,
        totalTestCases,
      ),
    );
});
