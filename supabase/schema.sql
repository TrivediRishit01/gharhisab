-- GharHisab: saved estimates + pre-launch feedback
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.estimates (
  id bigint generated always as identity primary key,
  calculator text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  message text not null,
  contact text,
  created_at timestamptz not null default now()
);

alter table public.estimates enable row level security;
alter table public.feedback enable row level security;

-- Public website may INSERT only. No public read/update/delete.
create policy "anon insert estimates"
  on public.estimates for insert
  to anon
  with check (char_length(summary) <= 2000);

create policy "anon insert feedback"
  on public.feedback for insert
  to anon
  with check (char_length(message) <= 2000);
