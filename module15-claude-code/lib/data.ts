import type { Expense } from "@/src/types/expense";

// Єдине джерело початкових демонстраційних даних для екранів застосунку.
const expenses: Expense[] = [
  { id: "expense-1", title: "Продукти на тиждень", amountKopiyky: 184950, category: "Їжа", createdAt: "2026-12-12T16:25:00.000Z" },
  { id: "expense-2", title: "Проїзний на автобус", amountKopiyky: 80000, category: "Транспорт", createdAt: "2026-12-11T08:10:00.000Z" },
  { id: "expense-3", title: "Кава з друзями", amountKopiyky: 14500, category: "Їжа", createdAt: "2026-12-10T13:40:00.000Z" },
  { id: "expense-4", title: "Зошити та ручки", amountKopiyky: 32900, category: "Покупки", createdAt: "2026-12-09T17:05:00.000Z" },
  { id: "expense-5", title: "Підписка на музику", amountKopiyky: 9990, category: "Інше", createdAt: "2026-12-08T10:00:00.000Z" },
  { id: "expense-6", title: "Обід в університеті", amountKopiyky: 21000, category: "Їжа", createdAt: "2026-12-07T12:20:00.000Z" },
];

/** Повертає копію seed-даних, щоб стан сторінки не змінював джерело. */
export function getExpenses(): Expense[] {
  return expenses.map((expense) => ({ ...expense }));
}
