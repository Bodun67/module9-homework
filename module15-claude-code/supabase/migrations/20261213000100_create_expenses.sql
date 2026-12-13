-- Модель із docs/DATA_MODEL.md. user_id не додаємо: його немає в MVP.
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  amount_kopiyky bigint not null check (amount_kopiyky > 0),
  category text not null check (category in ('Їжа', 'Транспорт', 'Покупки', 'Інше')),
  created_at timestamptz not null default now()
);

-- Без входу в акаунт політики доступу не створюємо. З RLS без політик
-- клієнтський доступ закритий; політику можна додати лише після окремого рішення.
alter table public.expenses enable row level security;
