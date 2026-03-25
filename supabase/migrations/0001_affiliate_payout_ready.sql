-- Affiliate payout ready (manual workflow)
-- Focus: commission tracking, referral tracking, affiliate payment profiles storage,
-- admin visibility + manual payout approval.

create extension if not exists pgcrypto;

-- Affiliates (per-user referral identity)
create table if not exists public.affiliates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id),
  referral_code text unique,
  commission_rate numeric default 0.30,
  status text check (status in ('active', 'pending', 'suspended')) default 'active',
  created_at timestamp with time zone default now()
);

create table if not exists public.referrals (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid references public.affiliates(id),
  referred_user_id uuid references public.users(id),
  referral_code text,
  status text,
  created_at timestamp with time zone default now()
);

-- Click tracking from referral links (visitor-level)
create table if not exists public.affiliate_clicks (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid references public.affiliates(id),
  referral_code text,
  visitor_id text,
  ip_address text,
  user_agent text,
  created_at timestamp with time zone default now()
);

-- Commission rows (derived from payments)
create table if not exists public.affiliate_commissions (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid references public.affiliates(id),
  referral_id uuid references public.referrals(id),
  payment_id uuid references public.payments(id),
  commission_amount numeric,
  currency text,
  status text check (status in ('pending', 'approved', 'paid', 'rejected')) default 'pending',
  created_at timestamp with time zone default now()
);

-- Manual payout records (admin creates & marks as paid/failed)
create table if not exists public.affiliate_payouts (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid references public.affiliates(id),
  payout_amount numeric,
  currency text,
  payout_method text check (payout_method in ('bank_transfer', 'paypal', 'wise', 'stripe', 'crypto')) default 'bank_transfer',
  payout_reference text,
  status text check (status in ('pending', 'processing', 'paid', 'failed')) default 'pending',
  notes text,
  processed_by_admin_id uuid references public.users(id),
  created_at timestamp with time zone default now(),
  processed_at timestamp with time zone
);

-- Stored payout destination details.
-- Security note: in production, prefer encryption-at-rest or KMS-managed encryption.
create table if not exists public.affiliate_payment_profiles (
  id uuid primary key default gen_random_uuid(),
  affiliate_id uuid references public.affiliates(id),
  payout_method text,
  country text,
  recipient_name text,
  payment_email text,
  bank_name text,
  bank_account_number text,
  bank_account_holder text,
  swift_code text,
  wallet_address text,
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists affiliate_clicks_referral_code_idx
  on public.affiliate_clicks(referral_code);

-- Update payments table: link payments to affiliate attribution
alter table public.payments
  add column if not exists affiliate_id uuid references public.affiliates(id),
  add column if not exists referral_code text;

create index if not exists payments_affiliate_id_idx
  on public.payments(affiliate_id);

