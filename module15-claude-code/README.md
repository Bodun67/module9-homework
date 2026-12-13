# Навчальний проєкт — Кишеньковий бюджет

Next.js + TypeScript застосунок для демонстрації структури екранів, спільних компонентів, централізованих тестових даних, фільтрації та валідації форми.

**GitHub:** https://github.com/Bodun67/module9-homework/tree/main/module15-claude-code

### Що виконано

- Створено CLAUDE.md з усіма сімома потрібними розділами.
- Додано паспорт проєкту, модель даних, критерії приймання та план MVP у `docs/`.
- Підготовлено базовий маршрут `/`, layout і мінімальні стилі.
- Додано команди запуску, build, lint і typecheck.
- Ведеться журнал агента `docs/AGENT_LOG.md`; у ньому чесно зазначено, що задачу тут виконував Codex, а не Claude Code.
- Підготовлено проектний `.mcp.json` без секретів, SQL-міграцію `expenses` і наступну задачу T02 з TypeScript-моделлю.
- Додано два Playwright тести для критеріїв AC22 і AC23.
- Додано Screen Map, форму витрати за специфікацією і демонстраційні дані у `lib/data.ts`.
- Додано спільні `Card`, `Button`, `EmptyState`, пошук, категорійний фільтр та порожній стан без збігів.
- Додано перевірки форми й навігації у Playwright.

### Запуск

```bash
npm install
npm run dev
```

Перевірки:

```bash
npm run build
npm run lint
npm run typecheck
npx playwright test
```

### Документи

- [`CLAUDE.md`](CLAUDE.md)
- [`PROJECT_CONCEPT.md`](docs/PROJECT_CONCEPT.md)
- [`DATA_MODEL.md`](docs/DATA_MODEL.md)
- [`ACCEPTANCE_CRITERIA.md`](docs/ACCEPTANCE_CRITERIA.md)
- [`TASKS.md`](docs/TASKS.md)
- [`AGENT_LOG.md`](docs/AGENT_LOG.md)
- [`SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md)
- [`PROJECT_DESIGN.md`](docs/PROJECT_DESIGN.md)
- [`FORMS.md`](docs/FORMS.md)

### Скріншоти

- [`01-dashboard.png`](docs/design/01-dashboard.png) — основний екран на комп'ютері.
- [`02-empty-filter.png`](docs/design/02-empty-filter.png) — повідомлення, коли фільтр не знайшов записів.
- [`03-mobile.png`](docs/design/03-mobile.png) — адаптивний екран смартфона.

У `.mcp.json` треба вставити Project ID dev-проєкту. Міграцію не застосовано; SQL очікує перегляду та окремого підтвердження.

### Відповідність завданню

Поточна версія працює на тестових даних із `lib/data.ts`. Дані, додані формою, зберігаються в стані сторінки до перезавантаження; БД і LocalStorage ще не підключені.
