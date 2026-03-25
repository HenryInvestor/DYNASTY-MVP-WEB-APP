-- Strategy library (reference decision frameworks, not copy trading)

create table if not exists public.strategy_library (
  id uuid primary key default gen_random_uuid(),
  name text,
  description text,
  strategy_json jsonb,
  created_at timestamp with time zone default now()
);

-- Time intelligence logs (cycle tracking)
create table if not exists public.time_intelligence_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  cycle_data_json jsonb,
  created_at timestamp with time zone default now()
);

