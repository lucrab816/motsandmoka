begin;

create table if not exists public.study_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  progress jsonb not null check (jsonb_typeof(progress) = 'object')
);

alter table public.study_progress enable row level security;

revoke all on public.study_progress from public, anon, authenticated;
grant select, insert, update on public.study_progress to authenticated;

drop policy if exists "Read own progress" on public.study_progress;
create policy "Read own progress" on public.study_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Create own progress" on public.study_progress;
create policy "Create own progress" on public.study_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own progress" on public.study_progress;
create policy "Update own progress" on public.study_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
