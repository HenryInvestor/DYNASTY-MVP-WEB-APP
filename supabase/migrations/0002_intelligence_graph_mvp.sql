-- Intelligence Graph MVP (structured interpreted outputs)
-- Black-box principle: store interpreted neutral features, not raw metaphysics charts.

create extension if not exists pgcrypto;

create table if not exists public.intelligence_graph (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  graph_version integer default 1,
  graph_json jsonb,
  confidence_score numeric,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- One active graph per user (latest version can be enforced by app logic).
create unique index if not exists intelligence_graph_user_id_unique
  on public.intelligence_graph(user_id);

create table if not exists public.intelligence_graph_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  graph_version integer,
  graph_json jsonb,
  change_summary text,
  trigger_source text,
  created_at timestamp with time zone default now()
);

-- Optional: store extracted features for evolution without reshaping graph_json too often.
create table if not exists public.intelligence_features (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  feature_key text,
  feature_value jsonb,
  confidence_score numeric,
  source_type text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists intelligence_features_user_id_idx
  on public.intelligence_features(user_id);

