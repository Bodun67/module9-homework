export const EXPENSE_CATEGORIES = ["Їжа", "Транспорт", "Покупки", "Інше"] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amountKopiyky: number;
  category: ExpenseCategory;
  createdAt: string;
}

export type ExpenseCategoryFilter = ExpenseCategory | "Усі категорії";

export interface ExpenseFilters {
  query: string;
  category: ExpenseCategoryFilter;
  fromDate: string;
  toDate: string;
}

export const EXPENSES_STORAGE_KEY = "pocket-budget:expenses:v1";
