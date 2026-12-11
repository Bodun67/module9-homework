const STORAGE_KEY = "pocket-budget:expenses:v1";
const CATEGORIES = ["Їжа", "Транспорт", "Покупки", "Інше"];
const CATEGORY_ICONS = { Їжа: "🍏", Транспорт: "🚋", Покупки: "🛍️", Інше: "✦" };
const $ = (selector) => document.querySelector(selector);

const form = $("#expenseForm");
const titleInput = $("#expenseTitle");
const amountInput = $("#expenseAmount");
const categoryInput = $("#expenseCategory");
const searchInput = $("#searchInput");
const categoryFilter = $("#categoryFilter");
const dateFromInput = $("#dateFrom");
const dateToInput = $("#dateTo");
const expenseList = $("#expenseList");
const emptyState = $("#emptyState");
const storageError = $("#storageError");
const dialog = $("#confirmDialog");

let expenses = [];
let pendingDelete = null;
let loadedFromStorage = false;
let returnFocusElement = null;

function readExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      loadedFromStorage = true;
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isExpense)) {
      throw new Error("Некоректний формат записів");
    }
    loadedFromStorage = true;
    return parsed;
  } catch (error) {
    storageError.hidden = false;
    storageError.textContent = "Не вдалося прочитати збережені витрати. Дані не перезаписано. Перевір налаштування сховища браузера.";
    return [];
  }
}

function isExpense(item) {
  return item && typeof item.id === "string" && typeof item.title === "string" &&
    Number.isInteger(item.amountKopiyky) && item.amountKopiyky > 0 &&
    CATEGORIES.includes(item.category) && typeof item.createdAt === "string" &&
    !Number.isNaN(Date.parse(item.createdAt));
}

function persist(nextExpenses) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextExpenses));
    expenses = nextExpenses;
    storageError.hidden = true;
    return true;
  } catch (error) {
    storageError.hidden = false;
    storageError.textContent = "Не вдалося зберегти витрату. Перевір доступне місце та дозвіл на збереження в браузері.";
    return false;
  }
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function inSelectedPeriod(expense) {
  const date = new Date(expense.createdAt);
  const key = localDateKey(date);
  if (dateFromInput.value && key < dateFromInput.value) return false;
  if (dateToInput.value && key > dateToInput.value) return false;
  return true;
}

function periodExpenses() { return expenses.filter(inSelectedPeriod); }

function visibleExpenses() {
  const query = searchInput.value.trim().toLocaleLowerCase("uk-UA");
  return periodExpenses().filter((expense) => {
    const matchesQuery = expense.title.toLocaleLowerCase("uk-UA").includes(query);
    const matchesCategory = categoryFilter.value === "all" || expense.category === categoryFilter.value;
    return matchesQuery && matchesCategory;
  }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

function formatMoney(kopiyky) {
  return new Intl.NumberFormat("uk-UA", { style: "currency", currency: "UAH", minimumFractionDigits: 2 }).format(kopiyky / 100);
}

function formatDate(iso) {
  return new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
}

function updateSummary() {
  const currentPeriod = periodExpenses();
  const total = currentPeriod.reduce((sum, item) => sum + item.amountKopiyky, 0);
  const byCategory = Object.fromEntries(CATEGORIES.map((name) => [name, 0]));
  currentPeriod.forEach((item) => { byCategory[item.category] += item.amountKopiyky; });
  const top = CATEGORIES.map((name) => [name, byCategory[name]]).sort((a, b) => b[1] - a[1])[0];

  $("#totalAmount").textContent = formatMoney(total);
  $("#expenseCount").textContent = String(currentPeriod.length);
  const now = new Date();
  const firstThisMonth = localDateKey(new Date(now.getFullYear(), now.getMonth(), 1));
  const lastThisMonth = localDateKey(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  $("#periodLabel").textContent = dateFromInput.value === firstThisMonth && dateToInput.value === lastThisMonth
    ? new Intl.DateTimeFormat("uk-UA", { month: "long", year: "numeric" }).format(now)
    : `${dateFromInput.value || "Початок"} — ${dateToInput.value || "сьогодні"}`;
  $("#topCategory").textContent = top && top[1] > 0 ? top[0] : "—";
  $("#topCategoryAmount").textContent = top && top[1] > 0 ? formatMoney(top[1]) : "Поки немає витрат";

  $("#categoryTotals").replaceChildren(...CATEGORIES.map((name) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    const dot = document.createElement("span"); dot.className = "chip-dot"; dot.setAttribute("aria-hidden", "true");
    const label = document.createElement("span"); label.textContent = name;
    const value = document.createElement("strong"); value.textContent = formatMoney(byCategory[name]);
    chip.append(dot, label, value);
    return chip;
  }));
}

function renderList() {
  const visible = visibleExpenses();
  expenseList.replaceChildren(...visible.map((expense) => {
    const row = document.createElement("article"); row.className = "expense-row";
    const icon = document.createElement("span"); icon.className = "expense-icon"; icon.textContent = CATEGORY_ICONS[expense.category]; icon.setAttribute("aria-hidden", "true");
    const info = document.createElement("div"); info.className = "expense-info";
    const title = document.createElement("div"); title.className = "expense-title"; title.textContent = expense.title;
    const meta = document.createElement("div"); meta.className = "expense-meta"; meta.textContent = `${expense.category} · ${formatDate(expense.createdAt)}`;
    info.append(title, meta);
    const amount = document.createElement("strong"); amount.className = "expense-amount"; amount.textContent = `− ${formatMoney(expense.amountKopiyky)}`;
    const del = document.createElement("button"); del.type = "button"; del.className = "delete-button"; del.textContent = "×"; del.setAttribute("aria-label", `Видалити: ${expense.title}`);
    del.addEventListener("click", () => openConfirm(expense.id, `Видалити «${expense.title}»?`));
    row.append(icon, info, amount, del);
    return row;
  }));
  const hasAny = expenses.length > 0;
  const hasVisible = visible.length > 0;
  emptyState.hidden = hasVisible;
  if (!hasAny) {
    $("#emptyTitle").textContent = "Поки немає витрат";
    $("#emptyCopy").textContent = "Додай перший запис у форму вище — і тут з’явиться твоя історія.";
  } else {
    $("#emptyTitle").textContent = "За цими умовами нічого не знайдено";
    $("#emptyCopy").textContent = "Зміни пошук або фільтри, щоб побачити інші записи.";
  }
  $("#visibleCount").textContent = `${visible.length} ${pluralize(visible.length, "запис", "записи", "записів")}`;
  updateSummary();
}

function pluralize(n, one, few, many) {
  const mod10 = n % 10; const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function clearErrors() {
  $("#titleError").textContent = ""; $("#amountError").textContent = ""; $("#categoryError").textContent = "";
}

function showFormMessage(message, state = "") {
  const node = $("#formMessage"); node.textContent = message; node.className = `form-message ${state}`.trim();
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); clearErrors(); showFormMessage("");
  const title = titleInput.value.trim();
  const normalizedAmount = amountInput.value.trim().replace(",", ".");
  const amount = Number(normalizedAmount);
  const amountKopiyky = Math.round(amount * 100);
  const category = categoryInput.value;
  let valid = true;
  if (!title) { $("#titleError").textContent = "Введи назву витрати."; valid = false; }
  if (!Number.isFinite(amount) || amountKopiyky < 1 || Math.abs(amount * 100 - amountKopiyky) > 0.00001) {
    $("#amountError").textContent = "Вкажи суму понад 0 грн, максимум до копійки."; valid = false;
  }
  if (!CATEGORIES.includes(category)) { $("#categoryError").textContent = "Обери категорію зі списку."; valid = false; }
  if (!valid) { showFormMessage("Перевір поля, позначені червоним.", "error"); return; }

  const expense = { id: globalThis.crypto?.randomUUID?.() || `exp_${Date.now()}_${Math.random().toString(16).slice(2)}`, title, amountKopiyky, category, createdAt: new Date().toISOString() };
  if (!persist([expense, ...expenses])) { showFormMessage("Не вдалося зберегти. Дані форми залишилися.", "error"); return; }
  form.reset(); showFormMessage("Витрату збережено.", "success"); renderList(); titleInput.focus();
});

function openConfirm(id, message) {
  pendingDelete = id;
  returnFocusElement = document.activeElement;
  $("#dialogTitle").textContent = message;
  $("#dialogText").textContent = id === "ALL" ? "Усі записи буде видалено з цього браузера." : "Запис зникне з історії та локального сховища.";
  dialog.showModal();
  $("#cancelDelete").focus();
}

$("#cancelDelete").addEventListener("click", () => { dialog.close(); pendingDelete = null; });
dialog.addEventListener("click", (event) => { if (event.target === dialog) { dialog.close(); pendingDelete = null; } });
$("#confirmDelete").addEventListener("click", () => {
  const next = pendingDelete === "ALL" ? [] : expenses.filter((item) => item.id !== pendingDelete);
  const trigger = returnFocusElement;
  if (persist(next)) { dialog.close(); pendingDelete = null; returnFocusElement = null; renderList(); showFormMessage("Список оновлено.", "success"); trigger?.focus(); }
});

$("#clearAllButton").addEventListener("click", () => {
  if (!expenses.length) { showFormMessage("Список уже порожній."); return; }
  openConfirm("ALL", "Очистити всі витрати?");
});

[searchInput, categoryFilter, dateFromInput, dateToInput].forEach((control) => {
  control.addEventListener("input", renderList); control.addEventListener("change", renderList);
});

$("#loadDemoButton").addEventListener("click", () => {
  const today = new Date();
  const demo = [
    { id: "demo_food", title: "Продукти на тиждень", amountKopiyky: 68550, category: "Їжа", createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 20).toISOString() },
    { id: "demo_transport", title: "Проїзд містом", amountKopiyky: 3200, category: "Транспорт", createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 10).toISOString() },
    { id: "demo_coffee", title: "Кава з собою", amountKopiyky: 8900, category: "Їжа", createdAt: new Date(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 1), 11, 5).toISOString() },
    { id: "demo_book", title: "Блокнот для навчання", amountKopiyky: 14900, category: "Покупки", createdAt: new Date(today.getFullYear(), today.getMonth(), Math.max(1, today.getDate() - 2), 16, 35).toISOString() },
  ];
  if (persist(demo)) { renderList(); showFormMessage("Демо-записи додано.", "success"); }
});

const now = new Date();
dateFromInput.value = localDateKey(new Date(now.getFullYear(), now.getMonth(), 1));
dateToInput.value = localDateKey(new Date(now.getFullYear(), now.getMonth() + 1, 0));
expenses = readExpenses();
renderList();
