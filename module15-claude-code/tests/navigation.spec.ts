import { expect, test } from "@playwright/test";

test("AC22: головна показує dashboard і навігацію між його секціями", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: "Твої витрати, під контролем." })).toBeVisible();

  const navigation = page.getByRole("navigation", { name: "Основна навігація" });
  for (const item of [
    { label: "Огляд", hash: "#overview" },
    { label: "Додати витрату", hash: "#add-expense" },
    { label: "Історія", hash: "#history" },
  ]) {
    const link = navigation.getByRole("link", { name: item.label });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${item.hash.replace("#", "\\#")}$`));
    await expect(link).toHaveAttribute("aria-current", "location");
  }
});

test("AC23: неіснуючий маршрут показує сторінку 404", async ({ page, request }) => {
  const response = await request.get("/route-that-does-not-exist");

  expect(response.status()).toBe(404);
  await page.goto("/route-that-does-not-exist");
  await expect(page.getByRole("heading", { level: 1, name: "Такої сторінки немає" })).toBeVisible();
});
