import type { Expense } from "./expense";

const validExample: Expense = {
  id: "exp_demo_01",
  title: "Продукти",
  amountKopiyky: 12550,
  category: "Їжа",
  createdAt: "2026-12-13T10:00:00.000Z",
};

// @ts-expect-error Категорія має входити до ExpenseCategory.
const invalidCategoryExample: Expense = { ...validExample, category: "Медицина" };

void invalidCategoryExample;
