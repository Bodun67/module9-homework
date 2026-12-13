import { expect, test } from "@playwright/test";

test("AC26: коректна витрата додається до демонстраційного стану", async ({ page }) => {
  await page.goto("/");
  const initialCount = await page.getByRole("list", { name: "Список витрат" }).getByRole("listitem").count();

  await page.getByLabel("Назва витрати").fill("Квитки в кіно");
  await page.getByLabel("Сума, ₴").fill("125,50");
  await page.getByLabel("Категорія", { exact: true }).selectOption({ label: "Покупки" });
  await page.getByRole("button", { name: "＋ Додати витрату" }).click();

  await expect(page.getByText("Витрату додано до списку.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Список витрат" }).getByRole("listitem")).toHaveCount(initialCount + 1);
  await expect(page.getByText("Квитки в кіно", { exact: true })).toBeVisible();
});

test("AC24: назва коротша за три символи блокує форму", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Назва витрати").fill("а ");
  await page.getByLabel("Сума, ₴").fill("50");
  await page.getByRole("button", { name: "＋ Додати витрату" }).click();

  await expect(page.getByText("Введи назву від 3 до 100 символів.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Список витрат" }).getByRole("listitem")).toHaveCount(6);
});

test("AC25: некоректна сума блокує форму", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Назва витрати").fill("Обід");
  await page.getByLabel("Сума, ₴").fill("0");
  await page.getByRole("button", { name: "＋ Додати витрату" }).click();

  await expect(page.getByText("Вкажи суму більше нуля, максимум із двома знаками після коми.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Список витрат" }).getByRole("listitem")).toHaveCount(6);
});

test("AC09: пошук без збігів показує повідомлення і скидання", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Знайти витрату...").fill("нескінченний космос");

  await expect(page.getByRole("status").getByRole("heading", { name: "За цими умовами нічого не знайдено" })).toBeVisible();
  await page.getByRole("button", { name: "Скинути фільтри" }).first().click();
  await expect(page.getByRole("list", { name: "Список витрат" }).getByRole("listitem")).toHaveCount(6);
});
