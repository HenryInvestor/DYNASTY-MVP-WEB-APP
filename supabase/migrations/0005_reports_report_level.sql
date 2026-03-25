-- Report level: free vs full

alter table public.reports
  add column if not exists report_level text check (report_level in ('free', 'full')) default 'full';

