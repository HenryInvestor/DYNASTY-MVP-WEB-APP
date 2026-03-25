-- Coach sessions + profile layers
create table if not exists public.coach_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  session_json jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists public.decision_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  profile_json jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists public.behavior_patterns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  pattern_json jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists public.timing_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  timing_json jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists public.identity_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  identity_json jsonb,
  created_at timestamp with time zone default now()
);

-- Myfxbook integrations (read-only analytics ingestion)
create table if not exists public.connected_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  provider text,
  account_id text,
  connection_status text,
  created_at timestamp with time zone default now()
);

create table if not exists public.trading_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  provider text,
  account_name text,
  account_type text,
  base_currency text,
  created_at timestamp with time zone default now()
);

create table if not exists public.trade_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  trade_json jsonb,
  imported_at timestamp with time zone default now()
);

create table if not exists public.performance_metrics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  metrics_json jsonb,
  updated_at timestamp with time zone default now()
);

