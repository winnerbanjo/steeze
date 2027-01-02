create table if not exists public.steez_site_content (
  key text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.steez_site_content enable row level security;

-- The storefront reads and writes this table through server routes using the service role key.
-- No public or anon policies are created.
