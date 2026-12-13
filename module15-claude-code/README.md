# Домашнє завдання — Модуль 15
## CLAUDE.md і перша задача: Кишеньковий бюджет

Це окремий Next.js + TypeScript каркас підсумкового проєкту та результат задачі T01 з `docs/TASKS.md`.

**GitHub:** https://github.com/Bodun67/module9-homework/tree/main/module15-claude-code

### Що виконано

- Створено CLAUDE.md з усіма сімома потрібними розділами.
- Додано паспорт проєкту, модель даних, критерії приймання та план MVP у `docs/`.
- Підготовлено базовий маршрут `/`, layout і мінімальні стилі.
- Додано команди запуску, build, lint і typecheck.
- Ведеться журнал агента `docs/AGENT_LOG.md`; у ньому чесно зазначено, що задачу тут виконував Codex, а не Claude Code.
- Підготовлено проектний `.mcp.json` без секретів, SQL-міграцію `expenses` і наступну задачу T02 з TypeScript-моделлю.
- Додано два Playwright тести для критеріїв AC22 і AC23.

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

У `.mcp.json` треба вставити Project ID dev-проєкту. Міграцію не застосовано; SQL очікує перегляду та окремого підтвердження.

### Відповідність завданню

Виконано лише T01 — підготовлено app shell. Форма витрат, LocalStorage та інші функції залишені для наступних задач плану.
