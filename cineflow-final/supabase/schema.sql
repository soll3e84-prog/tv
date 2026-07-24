create extension if not exists pgcrypto;
create table if not exists public.library_entries(
 id uuid primary key default gen_random_uuid(), media_id text not null, source text not null check(source in('tmdb','anilist')), media_type text not null check(media_type in('movie','tv','anime')), title text not null, poster text, status text not null check(status in('watching','completed','plan','favorite','dropped','paused','hidden')), progress numeric not null default 0, rating numeric, notes text not null default '', started_at timestamptz, finished_at timestamptz, rewatch_count integer not null default 0, watched_episodes jsonb not null default '[]'::jsonb, updated_at timestamptz not null default now(), unique(media_id,source));
create index if not exists library_status_idx on public.library_entries(status);
alter table public.library_entries enable row level security;
-- لا توجد سياسات عامة. التطبيق يقرأ ويكتب من الخادم فقط عبر Service Role.
