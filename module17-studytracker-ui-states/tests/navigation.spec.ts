import { expect, test } from "@playwright/test";

const screens = [
  { label: "Огляд", heading: "Огляд навчання", path: "/" },
  { label: "Предмети", heading: "Предмети", path: "/subjects" },
  { label: "Завдання", heading: "Завдання", path: "/tasks" },
  { label: "Статистика", heading: "Статистика", path: "/stats" },
  { label: "Вхід", heading: "Вхід", path: "/login" },
];

test("кожен пункт навігації відкриває свій екран", async ({ page }) => {
  await page.goto("/");

  for (const screen of screens) {
    const link = page.getByRole("navigation", { name: "Основна навігація" })
      .getByRole("link", { name: screen.label });

    await link.click();
    await expect(page).toHaveURL(new RegExp(`${screen.path.replace("/", "\\/")}$`));
    await expect(page.getByRole("heading", { level: 1, name: screen.heading })).toBeVisible();
    await expect(link).toHaveAttribute("aria-current", "page");
  }
});

test("невідома адреса показує сторінку 404", async ({ page }) => {
  await page.goto("/route-that-does-not-exist");

  await expect(page.getByRole("heading", { level: 1, name: "Сторінку не знайдено" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Повернутися на головну" })).toHaveAttribute("href", "/");
});
