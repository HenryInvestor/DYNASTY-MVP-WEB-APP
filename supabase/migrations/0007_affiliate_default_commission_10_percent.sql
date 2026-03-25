-- Default affiliate commission is 10%
alter table public.affiliates
  alter column commission_rate set default 0.10;

-- Normalize existing rows to 10% where commission_rate is null or using old 30% default
update public.affiliates
set commission_rate = 0.10
where commission_rate is null or commission_rate = 0.30;
