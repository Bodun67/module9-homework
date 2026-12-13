"use client";

import { useMemo, useState } from "react";
import { ExpenseForm } from "@/components/expense-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getExpenses } from "@/lib/data";
import { EXPENSE_CATEGORIES, type Expense, type ExpenseCategoryFilter } from "@/src/types/expense";

const dateFormat = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long", timeZone: "UTC" });

function formatMoney(amountKopiyky: number) {
  const [whole, fraction] = (amountKopiyky / 100).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return `${grouped},${fraction} ₴`;
}

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>(() => getExpenses());
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ExpenseCategoryFilter>("Усі категорії");

  const visibleExpenses = useMemo(() => expenses
    .filter((expense) => expense.title.toLocaleLowerCase("uk").includes(query.trim().toLocaleLowerCase("uk")))
    .filter((expense) => category === "Усі категорії" || expense.category === category)
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt)), [expenses, query, category]);

  const categoryTotals = useMemo(() => EXPENSE_CATEGORIES.map((item) => ({
    name: item,
    amount: expenses.filter((expense) => expense.category === item).reduce((sum, expense) => sum + expense.amountKopiyky, 0),
  })), [expenses]);
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amountKopiyky, 0);
  const filtersActive = query.trim().length > 0 || category !== "Усі категорії";

  function resetFilters() {
    setQuery("");
    setCategory("Усі категорії");
  }

  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">ФІНАНСИ ПРОСТО</p>
          <h1 id="page-title">Твої витрати,<br /><span>під контролем.</span></h1>
          <p className="hero-copy">Записуй покупки й одразу бач загальну картину свого бюджету.</p>
        </div>
        <div className="hero-token" aria-hidden="true"><span>₴</span><i>↗</i></div>
      </section>

      <section className="summary-grid" aria-label="Огляд витрат" id="overview">
        <Card className="summary-card summary-card--dark">
          <div className="summary-label">Усього витрачено <span className="summary-icon" aria-hidden="true">↗</span></div>
          <strong className="summary-value">{formatMoney(totalAmount)}</strong>
          <span className="summary-note">за всіма записами</span>
        </Card>
        <Card className="summary-card">
          <div className="summary-label">Кількість записів <span className="summary-icon summary-icon--violet" aria-hidden="true">▤</span></div>
          <strong className="summary-value">{expenses.length}</strong>
          <span className="summary-note">доданих витрат</span>
        </Card>
        <Card className="summary-card">
          <div className="summary-label">Найбільша категорія <span className="summary-icon summary-icon--orange" aria-hidden="true">◉</span></div>
          <strong className="summary-category">{[...categoryTotals].sort((a, b) => b.amount - a.amount)[0]?.name ?? "—"}</strong>
          <span className="summary-note">{formatMoney(Math.max(...categoryTotals.map((item) => item.amount), 0))}</span>
        </Card>
      </section>

      <Card className="content-card" id="add-expense">
        <div className="section-heading">
          <div><p className="eyebrow">НОВИЙ ЗАПИС</p><h2>Додати витрату</h2></div>
          <span className="section-mark" aria-hidden="true">✳</span>
        </div>
        <ExpenseForm onAdd={(expense) => setExpenses((current) => [expense, ...current])} />
      </Card>

      <Card className="content-card history-card" id="history">
        <div className="section-heading section-heading--inline">
          <div><p className="eyebrow">ІСТОРІЯ</p><h2>Останні витрати</h2></div>
          {filtersActive && <Button type="button" variant="quiet" onClick={resetFilters}>Скинути фільтри</Button>}
        </div>
        <div className="filter-row">
          <label className="search-field" htmlFor="expense-search"><span aria-hidden="true">⌕</span><input id="expense-search" aria-label="Знайти витрату..." type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Знайти витрату..." /></label>
          <label className="visually-hidden" htmlFor="category-filter">Фільтр за категорією</label>
          <select id="category-filter" className="category-filter" value={category} onChange={(event) => setCategory(event.target.value as ExpenseCategoryFilter)}>
            <option>Усі категорії</option>
            {EXPENSE_CATEGORIES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="category-totals" aria-label="Суми за категоріями">
          {categoryTotals.map((item) => <span className="category-chip" key={item.name}><i data-category={item.name} />{item.name}<strong>{formatMoney(item.amount)}</strong></span>)}
        </div>
        {visibleExpenses.length === 0 ? (
          <EmptyState
            title={expenses.length === 0 ? "Поки немає витрат" : "За цими умовами нічого не знайдено"}
            description={expenses.length === 0 ? "Додай першу витрату — і вона з’явиться тут." : "Зміни пошуковий запит або скинь фільтри, щоб побачити записи."}
            actionLabel={filtersActive ? "Скинути фільтри" : undefined}
            onAction={filtersActive ? resetFilters : undefined}
          />
        ) : (
          <ul className="expense-list" aria-label="Список витрат">
            {visibleExpenses.map((expense) => (
              <li className="expense-item" key={expense.id}>
                <span className="expense-icon" data-category={expense.category} aria-hidden="true">{expense.category === "Транспорт" ? "🚌" : expense.category === "Їжа" ? "☕" : expense.category === "Покупки" ? "🛍️" : "✦"}</span>
                <span className="expense-info"><strong>{expense.title}</strong><small>{expense.category} · {dateFormat.format(new Date(expense.createdAt))}</small></span>
                <strong className="expense-amount">− {formatMoney(expense.amountKopiyky)}</strong>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </main>
  );
}
