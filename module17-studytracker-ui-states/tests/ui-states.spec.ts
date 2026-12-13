import { expect, test } from "@playwright/test";

test("головний екран показує skeleton під час повільного завантаження", async ({ page }) => {
  await page.goto("/?simulate=slow");

  await expect(page.getByLabel("Завантажується підсумок тижня")).toBeVisible();
  await expect(page.getByLabel(/Завантажується картка заняття/)).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Підсумок тижня" })).toBeVisible({ timeout: 5_000 });
  await expect(page.getByRole("heading", { name: "Масиви та методи" })).toBeVisible();
});

test("помилка завантаження показує повідомлення і повторну спробу", async ({ page }) => {
  await page.goto("/?simulate=error");

  await expect(page.getByRole("alert").getByText("Не вдалося завантажити заняття")).toBeVisible();
  await page.getByRole("button", { name: "Спробувати ще раз" }).click();
  await expect(page.getByRole("alert").getByText("Не вдалося завантажити заняття")).toBeVisible();
});

test("порожній список показує підказку та веде до форми заняття", async ({ page }) => {
  await page.goto("/?simulate=empty");

  await expect(page.getByRole("status").getByText("Ще немає жодного заняття")).toBeVisible();
  await page.getByRole("link", { name: "Перейти до форми" }).click();
  await expect(page).toHaveURL(/#lesson-form$/);
  await expect(page.getByRole("heading", { name: "Додати заняття" })).toBeInViewport();
});

test("звичайний режим показує підсумок і три картки занять", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("3 год 15 хв")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Останні заняття" })).toBeVisible();
  await expect(page.locator(".session-card")).toHaveCount(3);
});
