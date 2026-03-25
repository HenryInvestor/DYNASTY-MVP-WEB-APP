-- Extend affiliate_payment_profiles with method-specific payout fields

alter table public.affiliate_payment_profiles
  add column if not exists blockchain_network text,
  add column if not exists wallet_tag text,
  add column if not exists stripe_account_id text;

