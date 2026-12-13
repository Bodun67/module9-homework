import { expect, test } from "@playwright/test";

test("AC22: головна показує назву і призначення застосунку", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: "Кишеньковий бюджет" })).toBeVisible();
  await expect(page.getByText("Простий журнал допоможе записувати щоденні витрати та бачити підсумки за період.")).toBeVisible();
});

test("AC23: неіснуючий маршрут повертає сторінку 404", async ({ request }) => {
  const response = await request.get("/route-that-does-not-exist");

  expect(response.status()).toBe(404);
});
