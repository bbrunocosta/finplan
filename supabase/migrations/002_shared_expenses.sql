begin;
create or replace function public.rename_workspace(w uuid,n text) returns void language plpgsql security definer set search_path='' as $$ begin if auth.uid() is null or not exists(select 1 from public.workspaces where id=w and owner_id=auth.uid()) then raise exception 'Unauthorized'; end if; update public.workspaces set name=trim(n) where id=w; end $$;
create or replace function public.list_workspace_members(w uuid) returns table(user_id uuid,email text) language sql stable security definer set search_path='' as $$ select m.user_id,u.email::text from public.workspace_members m join auth.users u on u.id=m.user_id where m.workspace_id=w and public.is_member(w) order by u.email $$;
revoke all on function public.rename_workspace(uuid,text),public.list_workspace_members(uuid) from public;
grant execute on function public.rename_workspace(uuid,text),public.list_workspace_members(uuid) to authenticated;
commit;
