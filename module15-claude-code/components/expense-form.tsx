"use client";

import { useState, type FormEvent } from "react";
import { EXPENSE_CATEGORIES, type Expense, type ExpenseCategory } from "@/src/types/expense";
import { Button } from "./ui/button";

type ExpenseFormProps = { onAdd: (expense: Expense) => void };

export function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("Їжа");
  const [errors, setErrors] = useState<{ title?: string; amount?: string }>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const normalizedAmount = amount.trim().replace(",", ".");
    const parsedAmount = Number(normalizedAmount);
    const nextErrors: typeof errors = {};

    if (cleanTitle.length < 3 || cleanTitle.length > 100) {
      nextErrors.title = "Введи назву від 3 до 100 символів.";
    }
    if (!normalizedAmount || !Number.isFinite(parsedAmount) || parsedAmount <= 0 || !/^\d+(\.\d{1,2})?$/.test(normalizedAmount)) {
      nextErrors.amount = "Вкажи суму більше нуля, максимум із двома знаками після коми.";
    }

    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length > 0) return;

    onAdd({
      id: `expense-${Date.now()}`,
      title: cleanTitle,
      amountKopiyky: Math.round(parsedAmount * 100),
      category,
      createdAt: new Date().toISOString(),
    });
    setTitle("");
    setAmount("");
    setCategory("Їжа");
    setMessage("Витрату додано до списку.");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="expense-title">Назва витрати</label>
        <input id="expense-title" value={title} onChange={(event) => setTitle(event.target.value)} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "title-error" : undefined} placeholder="Наприклад, кава" />
        {errors.title && <p className="field-error" id="title-error">{errors.title}</p>}
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="expense-amount">Сума, ₴</label>
          <input id="expense-amount" type="text" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} aria-invalid={Boolean(errors.amount)} aria-describedby={errors.amount ? "amount-error" : undefined} placeholder="0,00" />
          {errors.amount && <p className="field-error" id="amount-error">{errors.amount}</p>}
        </div>
        <div className="field">
          <label htmlFor="expense-category">Категорія</label>
          <select id="expense-category" value={category} onChange={(event) => setCategory(event.target.value as ExpenseCategory)}>
            {EXPENSE_CATEGORIES.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <div className="form-footer">
        <Button type="submit">＋ Додати витрату</Button>
        <p className="form-message" aria-live="polite">{message}</p>
      </div>
    </form>
  );
}
