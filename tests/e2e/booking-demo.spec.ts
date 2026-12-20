import { expect, test } from "@playwright/test";

test("sample booking stays in test mode through confirmation @mobile", async ({ page }, testInfo) => {
  await page.goto("/book/demo");
  await expect(page.getByText("Test mode", { exact: true })).toBeVisible();
  await expect(page.locator('button[name="type"]')).toHaveCount(3);
  const mobile = testInfo.project.name.includes("mobile");
  const session = mobile ? "Video follow-up" : "Initial consultation";
  await page.getByRole("button", { name: new RegExp(session) }).click();
  await page.getByRole("button", { name: "Show available times" }).click();
  await page.getByRole("button", { name: mobile ? "09:30" : "08:00" }).click();
  await page.getByRole("link", { name: /Continue as Alex/ }).click();
  const confirm = page.getByRole("button", { name: "Confirm test booking" });
  await confirm.click();
  await expect(page.getByRole("checkbox")).toBeFocused();
  await page.getByRole("checkbox").check();
  await confirm.click();
  await expect(page.getByRole("heading", { name: "Test booking complete" })).toBeVisible();
  await expect(page.getByText(session, { exact: true })).toBeVisible();
  await expect(page).toHaveURL(/\/book\/demo\?.*step=done/);
  await page.getByRole("link", { name: "Try another session" }).click();
  await expect(page).toHaveURL(/\/book\/demo$/);
});
