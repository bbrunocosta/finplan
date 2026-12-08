begin;
create table public.profiles (user_id uuid primary key references auth.users(id) on delete cascade, display_name text not null check(length(trim(display_name)) between 1 and 80), avatar text not null default '' check(length(avatar)<=180000));
alter table public.profiles enable row level security;
revoke all on public.profiles from anon,authenticated;
grant select,insert,update on public.profiles to authenticated;
create policy profile_read on public.profiles for select to authenticated using(user_id=auth.uid() or exists(select 1 from public.workspace_members m where m.user_id=profiles.user_id and public.is_member(m.workspace_id)));
create policy profile_insert on public.profiles for insert to authenticated with check(user_id=auth.uid());
create policy profile_update on public.profiles for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
commit;
