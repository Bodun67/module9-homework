# Supabase MCP — налаштування dev-проєкту

## Перед підключенням

1. Створи або обери окремий dev-проєкт Supabase.
2. Скопіюй Project ID (project ref) у Supabase Dashboard → Project Settings → General.
3. У `.mcp.json` заміни `REPLACE_WITH_DEV_PROJECT_REF` на цей ID. Project ref не є паролем; ключі та токени сюди не додавай.
4. Встанови Claude Code. У звичайному терміналі запусти `claude /mcp`, обери `supabase`, натисни Authenticate і заверши вхід у браузері.
5. Перевір підключення командою `claude mcp list`.

Поточне середовище не має Claude Code і Project ID, тому конфігурація залишена з явним placeholder. Не підключайся до невідомого чи production-проєкту.

## Міграція

Файл [`../supabase/migrations/20261213000100_create_expenses.sql`](../supabase/migrations/20261213000100_create_expenses.sql) створює лише таблицю `public.expenses` за моделлю з `DATA_MODEL.md`; `user_id` відсутній. Увімкнений RLS без політик блокує клієнтський доступ, доки окремо не визначено безпечну модель доступу.

SQL треба спочатку прочитати й перевірити. За вимогою завдання його не застосовано. Після окремого підтвердження міграцію можна застосувати через Supabase MCP і перевірити створену таблицю, а потім згенерувати `types/database.ts`.

Офіційні інструкції: [Supabase MCP Server](https://supabase.com/docs/guides/ai-tools/mcp).
