create extension if not exists pgcrypto;

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  district text not null,
  issue text not null,
  source_page text not null,
  ip_hash text not null
);

alter table public.service_requests enable row level security;

create policy "anon_can_insert_service_requests"
on public.service_requests
for insert
to anon
with check (true);

create policy "service_role_can_read_service_requests"
on public.service_requests
for select
to service_role
using (true);
