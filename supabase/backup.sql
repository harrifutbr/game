create table if not exists public.career_backups (
    user_id uuid primary key references auth.users(id) on delete cascade,
    slots jsonb not null check (jsonb_typeof(slots) = 'array' and jsonb_array_length(slots) <= 9),
    updated_at timestamptz not null default now()
);
alter table public.career_backups enable row level security;
revoke all on public.career_backups from anon;
grant select, insert, update on public.career_backups to authenticated;
drop policy if exists "read own career" on public.career_backups;
create policy "read own career" on public.career_backups for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "create own career" on public.career_backups;
create policy "create own career" on public.career_backups for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "update own career" on public.career_backups;
create policy "update own career" on public.career_backups for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
