import { expect, test } from "@playwright/test";

test("Login to QA Hub", async ({ page }) => {
  const username = process.env.QAHUB_USERNAME as string;
  const password = process.env.QAHUB_PASSWORD as string;

  await page.goto(
    "https://tredgate-training-qa-hub-74e558f9052f.herokuapp.com/",
  );
  await page
    .locator('input[data-testid="login-input-username"]')
    .fill(username);
  await page
    .locator('input[data-testid="login-input-password"]')
    .fill(password);
  await page.locator('button[data-testid="login-btn-submit"]').click();
  await expect(
    page.locator('[data-testid="page-header-title"]'),
    "Wait Until Header is Displayed",
  ).toBeVisible();
  await expect(
    page.locator('[data-testid="page-header-title"]'),
    "Assert Page Header has Text",
  ).toHaveText("Dashboard");
});
