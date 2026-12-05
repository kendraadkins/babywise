-- Babywise database setup.
-- Paste all of this into Supabase: SQL Editor > New query > Run.
-- It is safe to run more than once.

-- One row per user: which items they already have, and their budget.
create table if not exists public.user_lists (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  have_items text[] not null default '{}',
  budget numeric,
  updated_at timestamptz not null default now()
);

-- Row Level Security: each signed-in user can only see and change their own row.
-- This is what keeps one person's data private from everyone else.
alter table public.user_lists enable row level security;

drop policy if exists "Users can read their own list" on public.user_lists;
create policy "Users can read their own list"
  on public.user_lists for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own list" on public.user_lists;
create policy "Users can add their own list"
  on public.user_lists for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own list" on public.user_lists;
create policy "Users can update their own list"
  on public.user_lists for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Let signed-in users reach the table from the app (no access for signed-out visitors).
grant select, insert, update on public.user_lists to authenticated;
