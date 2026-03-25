-- Admin access control table
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text check (status in ('active', 'disabled')) default 'active',
  created_at timestamp with time zone default now()
);

create index if not exists admin_users_email_idx on public.admin_users(email);
